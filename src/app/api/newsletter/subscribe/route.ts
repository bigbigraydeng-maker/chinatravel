import { NextRequest, NextResponse } from 'next/server';
import { createHash } from 'crypto';
import { resolveNewsletterSource, type NewsletterSource } from '@/lib/analytics/newsletter-source';

const NOTE_TIMEOUT_MS = 3000;

function subscriberHash(email: string): string {
  return createHash('md5').update(email.toLowerCase()).digest('hex');
}

export async function POST(request: NextRequest) {
  let email: string;
  let name: string | undefined;
  let origin: NewsletterSource | null;

  try {
    const body = await request.json();
    email = body.email;
    name = body.name;
    origin = resolveNewsletterSource(body.form, body.attribution, body.click_ids);
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Valid email address required' }, { status: 400 });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const dc = process.env.MAILCHIMP_DATACENTER || 'us19';

  if (!apiKey || !audienceId) {
    console.error('Newsletter: MAILCHIMP_API_KEY or MAILCHIMP_AUDIENCE_ID not configured');
    return NextResponse.json({ error: 'Newsletter service not configured' }, { status: 500 });
  }

  const authHeader = `Basic ${Buffer.from(`anystring:${apiKey}`).toString('base64')}`;
  const baseUrl = `https://${dc}.api.mailchimp.com/3.0/lists/${audienceId}/members`;

  const nameParts = (name || '').trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ');

  try {
    const add = (withSource: NewsletterSource | null) =>
      fetch(baseUrl, {
        method: 'POST',
        headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email_address: email,
          status: 'pending',
          merge_fields: { FNAME: firstName, LNAME: lastName, ...(withSource ? { SOURCE: withSource.source } : {}) },
          ...(withSource ? { tags: [withSource.tag] } : {}),
        }),
      });

    let addResponse = await add(origin);
    let addData = await addResponse.json();

    // The source must never cost a subscriber: if Mailchimp refuses the request, try once without it.
    if (origin && addResponse.status === 400 && addData.title !== 'Member Exists') {
      console.error('Newsletter signup refused with its source, retrying without:', addData.title);
      addResponse = await add(null);
      addData = await addResponse.json();
    }

    if (addResponse.status === 400 && addData.title === 'Member Exists') {
      return handleExistingMember(email, firstName, lastName, authHeader, baseUrl);
    }

    if (!addResponse.ok) {
      console.error('Mailchimp API error:', addData);
      return NextResponse.json({ error: 'Failed to subscribe. Please try again.' }, { status: 500 });
    }

    if (origin) await addSourceNote(`${baseUrl}/${subscriberHash(email)}`, authHeader, origin.note);

    return NextResponse.json({
      message: 'Almost there! Please check your email to confirm your subscription.',
    });
  } catch (err) {
    console.error('Newsletter subscribe error:', err);
    return NextResponse.json({ error: 'Network error. Please try again.' }, { status: 500 });
  }
}

/** The signup already succeeded: a note that cannot be saved is logged and never shown to the visitor. */
async function addSourceNote(memberUrl: string, authHeader: string, note: string): Promise<void> {
  try {
    const res = await fetch(`${memberUrl}/notes`, {
      method: 'POST',
      headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ note }),
      signal: AbortSignal.timeout(NOTE_TIMEOUT_MS),
    });
    if (!res.ok) console.error('Newsletter source note not saved:', res.status);
  } catch (err) {
    console.error('Newsletter source note not saved:', err instanceof Error ? err.name : 'unknown');
  }
}

async function handleExistingMember(
  email: string,
  firstName: string,
  lastName: string,
  authHeader: string,
  baseUrl: string
): Promise<NextResponse> {
  const hash = subscriberHash(email);
  const memberUrl = `${baseUrl}/${hash}`;

  try {
    const memberResponse = await fetch(memberUrl, {
      headers: { Authorization: authHeader },
    });
    const memberData = await memberResponse.json();
    const status: string = memberData.status;

    if (status === 'subscribed') {
      return NextResponse.json({ message: "You're already subscribed — no action needed!" });
    }

    if (status === 'pending') {
      return NextResponse.json({
        message: "You should already have a confirmation email — please check your inbox.",
      });
    }

    // unsubscribed or cleaned: re-enable with a fresh double opt-in
    const patchResponse = await fetch(memberUrl, {
      method: 'PATCH',
      headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: 'pending',
        merge_fields: { FNAME: firstName, LNAME: lastName },
      }),
    });

    if (!patchResponse.ok) {
      console.error('Mailchimp PATCH error:', await patchResponse.json());
      return NextResponse.json({ error: 'Failed to subscribe. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({
      message: 'Almost there! Please check your email to confirm your subscription.',
    });
  } catch (err) {
    console.error('Newsletter member lookup error:', err);
    return NextResponse.json({ error: 'Network error. Please try again.' }, { status: 500 });
  }
}

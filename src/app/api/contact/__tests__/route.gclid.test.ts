/**
 * @jest-environment node
 *
 * WHY — the contact page never passed on Google's click id, so ad clicks that enquired there could
 * not be recognised as Google Ads leads. The CRM reads the "Google click ID" row from this email.
 */
const sent: Array<{ html: string }> = [];
jest.mock('resend', () => ({
  Resend: class {
    emails = { send: async (m: { html: string }) => { sent.push(m); return { error: null }; } };
  },
}));

import { POST } from '@/app/api/contact/route';

const base = { name: 'Test Person', email: 't@example.com', phone: '', travel_interest: 'China', message: 'hi' };
const call = (body: unknown) =>
  POST(new Request('http://x/api/contact', { method: 'POST', body: JSON.stringify(body) }) as never);

beforeEach(() => { sent.length = 0; process.env.RESEND_API_KEY = 're_test'; });

describe('POST /api/contact — click ID rows', () => {
  it('puts both click ids after the existing rows and before the message', async () => {
    expect((await call({ ...base, utm: { gclid: 'Cj0KCQjw_abc-DEF', fbclid: 'IwAR2x_abc' } })).status).toBe(200);
    const html = sent[0].html;
    expect(html).toContain('Google click ID</td><td>Cj0KCQjw_abc-DEF</td>');
    expect(html).toContain('Facebook click ID</td><td>IwAR2x_abc</td>');
    expect(html.indexOf('Form URL')).toBeLessThan(html.indexOf('Google click ID'));
    expect(html.indexOf('Google click ID')).toBeLessThan(html.indexOf('Message</strong>'));
  });

  it.each([undefined, null, 'x', {}, { gclid: 12345 }, { gclid: '<script>alert(1)</script>' }])(
    'still sends the enquiry, with no row, when utm is %p',
    async (utm) => {
      expect((await call({ ...base, utm })).status).toBe(200);
      expect(sent).toHaveLength(1);
      expect(sent[0].html).not.toMatch(/click ID|<script>/);
    },
  );
});

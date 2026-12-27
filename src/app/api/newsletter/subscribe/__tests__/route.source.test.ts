/**
 * @jest-environment node
 *
 * WHY — the source is a bonus on top of the signup. It must reach Mailchimp, and it must never cost a
 * subscriber: a failed note, an old cached page without the new fields, or junk still signs the person up.
 * People already on the list keep the source they have.
 */
import { NextRequest } from 'next/server';
import { POST } from '../route';

const mockFetch = jest.fn();
const realFetch = global.fetch;
const reply = (status: number, body: object = {}) => ({ ok: status < 300, status, json: async () => body });
const post = (body: object) =>
  POST(new NextRequest('http://localhost/api/newsletter/subscribe', { method: 'POST', body: JSON.stringify(body) }));
const sent = (i: number) => JSON.parse(mockFetch.mock.calls[i][1].body);
const full = {
  email: 'Ada@example.com',
  form: 'popup',
  attribution: { first_landing_path: '/', submit_path: '/china-tours', referrer_host: 'www.google.com', viewed_tour_paths: [] },
  click_ids: {},
};

beforeEach(() => {
  mockFetch.mockReset();
  global.fetch = mockFetch;
  process.env.MAILCHIMP_API_KEY = 'test-us19';
  process.env.MAILCHIMP_AUDIENCE_ID = 'list1';
  jest.spyOn(console, 'error').mockImplementation(() => undefined);
});
afterEach(() => {
  jest.restoreAllMocks();
  global.fetch = realFetch;
  delete process.env.MAILCHIMP_API_KEY;
  delete process.env.MAILCHIMP_AUDIENCE_ID;
});

it('saves the form, the channel tag and the note on a new subscriber, still pending confirmation', async () => {
  mockFetch.mockResolvedValue(reply(200));
  expect((await post(full)).status).toBe(200);
  expect(sent(0)).toMatchObject({ status: 'pending', merge_fields: { SOURCE: 'web_popup' }, tags: ['web_via_google_search'] });
  expect(mockFetch.mock.calls[1][0]).toMatch(/\/members\/[0-9a-f]{32}\/notes$/);
  expect(sent(1).note).toContain('Signed up on: /china-tours');
});

it.each([
  ['refused', () => Promise.resolve(reply(500))],
  ['unreachable', () => Promise.reject(new Error('down'))],
])('a note that is %s does not fail the signup', async (_name, note) => {
  mockFetch.mockResolvedValueOnce(reply(200)).mockImplementationOnce(note);
  expect((await post(full)).status).toBe(200);
});

it('an old cached page without the new fields signs up exactly as before', async () => {
  mockFetch.mockResolvedValue(reply(200));
  expect((await post({ email: 'ada@example.com' })).status).toBe(200);
  expect(mockFetch).toHaveBeenCalledTimes(1);
  expect(sent(0)).toEqual({ email_address: 'ada@example.com', status: 'pending', merge_fields: { FNAME: '', LNAME: '' } });
});

it('does not touch the source of somebody already on the list', async () => {
  mockFetch
    .mockResolvedValueOnce(reply(400, { title: 'Member Exists' }))
    .mockResolvedValueOnce(reply(200, { status: 'unsubscribed' }))
    .mockResolvedValueOnce(reply(200));
  expect((await post(full)).status).toBe(200);
  expect(sent(2)).toEqual({ status: 'pending', merge_fields: { FNAME: '', LNAME: '' } });
  expect(mockFetch).toHaveBeenCalledTimes(3);
});

it('signs the person up without the source when Mailchimp refuses the source', async () => {
  mockFetch
    .mockResolvedValueOnce(reply(400, { title: 'Invalid Resource' }))
    .mockResolvedValueOnce(reply(200))
    .mockResolvedValueOnce(reply(200));
  expect((await post(full)).status).toBe(200);
  expect(sent(1)).toEqual({ email_address: 'Ada@example.com', status: 'pending', merge_fields: { FNAME: '', LNAME: '' } });
});

it('gives the note a time limit, so a slow Mailchimp cannot hang the form', async () => {
  mockFetch.mockResolvedValue(reply(200));
  await post(full);
  expect(mockFetch.mock.calls[1][1].signal).toBeInstanceOf(AbortSignal);
});

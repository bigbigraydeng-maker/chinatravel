/** WHY — each place the form is shown must say which one it is, or "popup or footer?" stays unanswerable. */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import NewsletterSubscribeForm from '../NewsletterSubscribeForm';

const mockFetch = jest.fn();
const realFetch = global.fetch;
beforeEach(() => {
  mockFetch.mockReset().mockResolvedValue({ ok: true, json: async () => ({ message: 'ok' }) });
  global.fetch = mockFetch;
  sessionStorage.clear();
});
afterAll(() => {
  global.fetch = realFetch;
});

it.each([
  ['popup', <NewsletterSubscribeForm key="1" trackingLocation="popup" />],
  ['footer', <NewsletterSubscribeForm key="2" variant="footer" theme="light" />],
  ['blog', <NewsletterSubscribeForm key="3" variant="blog" />],
  ['subscribe_page', <NewsletterSubscribeForm key="4" form="subscribe_page" />],
])('sends form=%s with the first page and click id', async (form, element) => {
  sessionStorage.setItem('cts_first_touch_page', JSON.stringify({ first_landing_path: '/blog/x', referrer_host: 'www.google.com', viewed_tour_paths: [] }));
  sessionStorage.setItem('cts_utm_first_touch', JSON.stringify({ gclid: 'g1' }));
  render(element);
  fireEvent.change(screen.getByPlaceholderText('Your email address'), { target: { value: 'ada@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: /subscribe/i }));
  await waitFor(() => expect(mockFetch).toHaveBeenCalledTimes(1));
  const body = JSON.parse(mockFetch.mock.calls[0][1].body);
  expect(body).toMatchObject({ email: 'ada@example.com', form, click_ids: { gclid: 'g1' }, attribution: { first_landing_path: '/blog/x', referrer_host: 'www.google.com' } });
  await screen.findByText('ok');
  // the enquiry conversion event reports this key: a newsletter signup must not fill it
  expect(sessionStorage.getItem('cts_last_submit_attribution')).toBeNull();
});

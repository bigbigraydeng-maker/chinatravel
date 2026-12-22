/** WHY — the contact form must hand over the click id kept from the ad click (see route.gclid.test.ts). */
import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import ContactFormClient from '@/app/contact/ContactFormClient';

jest.mock('@/lib/analytics/lead-conversion', () => ({ fireLeadConversion: jest.fn() }));
jest.mock('@/components/GoogleTagManager', () => ({ triggerGtmEvent: jest.fn() }));

it('submits the stored gclid and fbclid with the enquiry', async () => {
  sessionStorage.setItem('cts_utm_first_touch', JSON.stringify({ gclid: 'Cj0KCQjw_abc', fbclid: 'IwAR2x' }));
  const fetchMock = jest.fn(async (..._args: unknown[]) => ({ ok: true, json: async () => ({ success: true }) }));
  (global as unknown as { fetch: unknown }).fetch = fetchMock;

  const { container } = render(<ContactFormClient />);
  fireEvent.submit(container.querySelector('form')!);

  await waitFor(() => expect(fetchMock).toHaveBeenCalled());
  const [url, init] = fetchMock.mock.calls[0] as [string, { body: string }];
  expect(url).toBe('/api/contact');
  expect(JSON.parse(init.body).utm).toEqual({ gclid: 'Cj0KCQjw_abc', fbclid: 'IwAR2x' });
});

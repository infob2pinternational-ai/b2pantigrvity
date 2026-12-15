import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inquiryEventForHref, trackInquiry, trackInquiryLink } from '../src/lib/inquiryAnalytics.js';

test('only call and WhatsApp destinations count as contact intent', () => {
    assert.equal(inquiryEventForHref('tel:+918589909034'), 'phone_click');
    assert.equal(inquiryEventForHref('https://wa.me/918589909034?text=draft'), 'whatsapp_click');
    for (const url of ['/#contact', '/services', 'mailto:info@example.com', 'https://wa.me.example.com/', null]) {
        assert.equal(inquiryEventForHref(url), null);
    }
});

test('send only the event and query-free page URL on production', () => {
    const calls = [];
    const location = new URL('https://www.b2pinternational.com/services?name=private#contact');
    const browser = { location, gtag: (...args) => calls.push(args) };
    trackInquiry('generate_lead', browser);
    trackInquiry('unknown_event', browser);
    trackInquiry('phone_click', { ...browser, location: new URL('https://preview.vercel.app/') });
    assert.deepEqual(calls, [['event', 'generate_lead', { page_location: 'https://www.b2pinternational.com/services' }]]);
    assert.doesNotThrow(() => trackInquiry('generate_lead', { location, gtag: () => { throw new Error('blocked'); } }));
});

test('a real link activation is a click event, not a lead', () => {
    const calls = [];
    const previous = globalThis.window;
    globalThis.window = {
        location: new URL('https://www.b2pinternational.com/services'),
        gtag: (...args) => calls.push(args),
    };
    try {
        const event = { isTrusted: true, target: { closest: () => ({ getAttribute: () => 'https://wa.me/918589909034?text=draft' }) } };
        trackInquiryLink(event);
        trackInquiryLink({ ...event, isTrusted: false });
        trackInquiryLink({ ...event, defaultPrevented: true });
        assert.deepEqual(calls, [['event', 'whatsapp_click', { page_location: 'https://www.b2pinternational.com/services' }]]);
    } finally {
        if (previous === undefined) delete globalThis.window;
        else globalThis.window = previous;
    }
});

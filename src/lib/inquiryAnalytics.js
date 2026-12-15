const productionHosts = new Set(['www.b2pinternational.com', 'b2pinternational.com']);
const eventNames = new Set(['generate_lead', 'whatsapp_click', 'phone_click']);

export function trackInquiry(eventName, browser = globalThis.window) {
    if (!browser || !productionHosts.has(browser.location.hostname) ||
        !eventNames.has(eventName) || typeof browser.gtag !== 'function') return;

    // Send only the page and event type, never form fields or destination URLs.
    try {
        browser.gtag('event', eventName, {
            page_location: browser.location.origin + browser.location.pathname,
        });
    } catch {
        // Analytics must not affect navigation or successful form submissions.
    }
}

export function inquiryEventForHref(href) {
    if (!href) return null;
    if (/^tel:\+?[\d(). -]+$/i.test(href)) return 'phone_click';
    try {
        const url = new URL(href);
        if (url.protocol === 'https:' && url.hostname === 'wa.me') return 'whatsapp_click';
    } catch {
        // Relative site links are not contact actions.
    }
    return null;
}

export function trackInquiryLink(event) {
    if (event.defaultPrevented || !event.isTrusted) return;
    const anchor = event.target?.closest?.('a[href]');
    const eventName = inquiryEventForHref(anchor?.getAttribute('href'));
    if (eventName) trackInquiry(eventName);
}

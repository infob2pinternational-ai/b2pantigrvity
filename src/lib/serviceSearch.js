const aliases = {
    1: 'led van mobile led truck ad van advertising van',
    2: 'led wall led screen stage rental video wall display',
    3: 'look walker lookwalker video walker walking billboard',
    4: 'car wrap vehicle graphics van branding',
    5: 'video shoot videography video service',
    7: 'print printing brochure flyer',
    8: '3d signage shop sign acrylic signboard',
};

function normalize(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function matchesServiceSearch(service, query) {
    const terms = normalize(query).split(' ').filter(Boolean);
    if (!terms.length) return true;

    const searchable = normalize([service.title, service.desc, aliases[service.id] ?? ''].join(' '));
    return terms.every(term => searchable.includes(term));
}

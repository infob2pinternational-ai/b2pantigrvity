import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchesServiceSearch } from '../src/lib/serviceSearch.js';

test('Services search accepts the examples shown on the page', () => {
    for (const [id, title, query] of [
        [1, 'Mobile LED Advertising Vans', ' LED VAN '],
        [5, 'Corporate Video Production', 'Video   Shoot'],
        [8, '3D Acrylic Signage & Shop Boards', '3d-signage'],
        [7, 'Commercial Printing Solutions', 'Printing']
    ]) assert.equal(matchesServiceSearch({ id, title }, query), true, query);
});

test('blank searches do not hide results; unrelated searches still do', () => {
    const printing = { id: 7, title: 'Commercial Printing Solutions', desc: 'Posters and books' };
    assert.equal(matchesServiceSearch(printing, '   '), true);
    assert.equal(matchesServiceSearch(printing, 'posters'), true);
    assert.equal(matchesServiceSearch(printing, 'video shoot'), false);
});

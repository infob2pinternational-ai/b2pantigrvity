import test from 'node:test';
import assert from 'node:assert/strict';
import { holidaySeasonAt } from '../src/lib/holidaySeason.js';

test('Christmas changes into New Year and then normal at midnight in Kerala', () => {
    const start = Date.parse('2026-12-19T18:30:00Z');
    const newYear = Date.parse('2026-12-30T18:30:00Z');
    const end = Date.parse('2027-01-07T18:30:00Z');
    assert.deepEqual(holidaySeasonAt(start - 1), { visible: false, theme: null, nextChange: start });
    assert.deepEqual(holidaySeasonAt(start), { visible: true, theme: 'christmas', nextChange: newYear });
    assert.deepEqual(holidaySeasonAt(newYear - 1), { visible: true, theme: 'christmas', nextChange: newYear });
    assert.deepEqual(holidaySeasonAt(newYear), { visible: true, theme: 'new-year', nextChange: end });
    assert.deepEqual(holidaySeasonAt(end - 1), { visible: true, theme: 'new-year', nextChange: end });
    assert.deepEqual(holidaySeasonAt(end), { visible: false, theme: null, nextChange: null });
});

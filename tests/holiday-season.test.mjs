import test from 'node:test';
import assert from 'node:assert/strict';
import { holidaySeasonAt } from '../src/lib/holidaySeason.js';

test('holiday treatment follows the start and expiry at midnight in Kerala', () => {
    const start = Date.parse('2026-12-19T18:30:00Z');
    const end = Date.parse('2027-01-01T18:30:00Z');
    assert.deepEqual(holidaySeasonAt(start - 1), { visible: false, nextChange: start });
    assert.deepEqual(holidaySeasonAt(start), { visible: true, nextChange: end });
    assert.deepEqual(holidaySeasonAt(end - 1), { visible: true, nextChange: end });
    assert.deepEqual(holidaySeasonAt(end), { visible: false, nextChange: null });
});

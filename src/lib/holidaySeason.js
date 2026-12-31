// Seasonal visuals follow Kerala local time. Keep the regular site outside these windows.
export const opensAt = Date.parse('2026-12-20T00:00:00+05:30');
export const newYearStartsAt = Date.parse('2026-12-31T00:00:00+05:30');
export const closesAt = Date.parse('2027-01-08T00:00:00+05:30');

export function holidaySeasonAt(now) {
    if (now < opensAt) return { visible: false, theme: null, nextChange: opensAt };
    if (now < newYearStartsAt) return { visible: true, theme: 'christmas', nextChange: newYearStartsAt };
    if (now < closesAt) return { visible: true, theme: 'new-year', nextChange: closesAt };
    return { visible: false, theme: null, nextChange: null };
}

// Seasonal homepage treatment, Dec 20–Jan 1 inclusive in Asia/Kolkata.
export const opensAt = Date.parse('2026-12-20T00:00:00+05:30');
export const closesAt = Date.parse('2027-01-02T00:00:00+05:30');

export function holidaySeasonAt(now) {
    if (now < opensAt) return { visible: false, nextChange: opensAt };
    if (now < closesAt) return { visible: true, nextChange: closesAt };
    return { visible: false, nextChange: null };
}

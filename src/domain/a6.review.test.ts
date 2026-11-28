import { describe, it, expect } from 'vitest';
import { RECAP_RULES, RULE_MESSAGES } from './rules';
import { checkAvailability } from './availability';

describe('review F7: exported rules are immutable', () => {
  it('RECAP_RULES is frozen', () => {
    expect(Object.isFrozen(RECAP_RULES)).toBe(true);
  });
});

describe('review F3: invalid booking data fails closed', () => {
  // valid request: 11:00-12:00, now 09:00, room not blocked
  const base = { start: 660, end: 720, now: 540, blocked: false };

  it.each([
    ['booking without start/end', [{ label: 'X' }]],
    ['NaN in booking', [{ label: 'X', start: NaN, end: 700 }]],
    ['booking start >= end', [{ label: 'X', start: 700, end: 600 }]],
    ['booking end above 1440', [{ label: 'X', start: 700, end: 1500 }]],
    ['bookings is undefined', undefined],
  ])('%s -> Unavailable (invalidBooking)', (_name, bookings) => {
    const r = checkAvailability({ ...base, bookings } as any);
    expect(r).toEqual({
      kind: 'unavailable',
      reasons: [RULE_MESSAGES.invalidBooking],
    });
  });

  it('valid non-overlapping booking is still Available (regression)', () => {
    const r = checkAvailability({
      ...base,
      bookings: [{ label: 'Faculty Meeting', start: 600, end: 660 }], // touching
    } as any);
    expect(r).toEqual({ kind: 'available' });
  });

  it('valid overlapping booking is still Unavailable (regression)', () => {
    const r = checkAvailability({
      ...base,
      bookings: [{ label: 'Programming Lab', start: 700, end: 780 }],
    } as any);
    expect(r.kind).toBe('unavailable');
  });
});
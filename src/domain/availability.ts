import type { Booking, CheckOutcome } from './types';
import { MAX_DURATION, MINUTE_CAP } from './time';
import { RULE_MESSAGES } from './rules';

export type { Booking, CheckOutcome } from './types';

// F3: runtime validation of booking data (TypeScript types are not checked at runtime)
function isValidBooking(b: unknown): b is Booking {
  if (typeof b !== 'object' || b === null) return false;
  const { start, end } = b as { start?: unknown; end?: unknown };
  return (
    typeof start === 'number' &&
    typeof end === 'number' &&
    Number.isFinite(start) &&
    Number.isFinite(end) &&
    start >= 0 &&
    end <= MINUTE_CAP &&
    start < end
  );
}

export function checkAvailability(args: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Booking[];
  roomName?: string;
}): CheckOutcome {
  const { start, end, now, blocked, bookings, roomName = 'This room' } = args;
  const reasons: string[] = [];

  if (!(start >= 0 && end <= MINUTE_CAP)) {
    reasons.push(RULE_MESSAGES.timeRange);
  }
  if (!(start < end)) reasons.push(RULE_MESSAGES.endAfterStart);
  if (!(start > now)) reasons.push(RULE_MESSAGES.startAfterNow);
  const duration = end - start;
  if (duration > MAX_DURATION) {
    reasons.push(RULE_MESSAGES.duration(duration));
  }
  if (blocked) reasons.push(RULE_MESSAGES.blocked(roomName));

  // F3: fail closed. Invalid booking data must not make the room look free.
  if (!Array.isArray(bookings) || !bookings.every(isValidBooking)) {
    reasons.push(RULE_MESSAGES.invalidBooking);
  } else {
    for (const b of bookings) {
      if (start < b.end && b.start < end) {
        reasons.push(RULE_MESSAGES.overlap(b.label, b.start, b.end));
      }
    }
  }
  return reasons.length === 0 ? { kind: 'available' } : { kind: 'unavailable', reasons };
}
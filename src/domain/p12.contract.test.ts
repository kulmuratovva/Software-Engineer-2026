import { describe, it, expect } from 'vitest';
import { checkAvailability } from './availability';
import { ROOMS } from '../data/rooms';
import { toMinutes } from './time';

const NOW = 540; // fictional "now" = 09:00, the real clock is never used

function run(roomId: string, start: string, end: string) {
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room) throw new Error(`Unknown room ${roomId}`);
  return checkAvailability({
    start: toMinutes(start) as number,
    end: toMinutes(end, true) as number,
    now: NOW,
    blocked: room.blocked,
    bookings: room.bookings,
    roomName: room.name,
  });
}
const text = (o: unknown) => JSON.stringify(o);

describe('Practice 12 contract tests', () => {
  it('T1 free interval -> available', () => {
    expect(run('305', '12:10', '12:50').kind).toBe('available');
  });
  it('T2 overlap with Programming Lab -> unavailable', () => {
    const o = run('101', '12:10', '12:50');
    expect(o.kind).toBe('unavailable');
    expect(text(o)).toMatch(/overlap/i);
    expect(text(o)).toContain('Programming Lab');
  });
  it('T3 blocked room -> unavailable', () => {
    const o = run('B12', '11:00', '12:00');
    expect(o.kind).toBe('unavailable');
    expect(text(o)).toMatch(/blocked/i);
  });
  it('T4 duration 0 -> unavailable (endAfterStart)', () => {
    const o = run('305', '11:00', '11:00');
    expect(o.kind).toBe('unavailable');
    expect(text(o)).toMatch(/endAfterStart|End time must be after start time/);
  });
  it('T5 duration 121 -> unavailable (duration)', () => {
    const o = run('305', '11:00', '13:01');
    expect(o.kind).toBe('unavailable');
    expect(text(o)).toMatch(/121 minutes/);
  });
  it('T6 past start -> unavailable (startAfterNow)', () => {
    const o = run('305', '08:00', '08:30');
    expect(o.kind).toBe('unavailable');
    expect(text(o)).toMatch(/startAfterNow|strictly after the current time/);
  });
  it('T7 adjacent: starts when booking ends -> available', () => {
    expect(run('101', '13:00', '13:30').kind).toBe('available');
  });
  it('T7b adjacent: ends when booking starts -> available', () => {
    expect(run('101', '11:00', '12:00').kind).toBe('available');
  });
  it('T8 bookings are unchanged after all checks', () => {
    const before = JSON.parse(JSON.stringify(ROOMS));
    run('305', '12:10', '12:50');
    run('101', '12:10', '12:50');
    run('B12', '11:00', '12:00');
    run('305', '11:00', '11:00');
    run('305', '11:00', '13:01');
    run('305', '08:00', '08:30');
    run('101', '13:00', '13:30');
    run('101', '11:00', '12:00');
    expect(JSON.parse(JSON.stringify(ROOMS))).toEqual(before);
  });
});
# Practice #12 - Shared contract

## User story
As a student, I want to choose a room, a start time and an end time,
so that I know if the room is available.

## Acceptance criteria
- AC1 Start time must be in the future: start > now (fictional "now"); start = now is not allowed.
- AC2 Duration (end - start) must be > 0 and <= 120 minutes.
- AC3 Overlapping bookings -> Unavailable.
- AC4 Blocked room -> Unavailable.
- AC5 A clear decision is shown; existing bookings are never changed.
- AC6 Invalid input gives an understandable message.

## Inputs
room, start (HH:MM), end (HH:MM), now (HH:MM, fictional), blocked flag (from room data), bookings (fictional).
Note: duration is not typed; duration = end - start.

## Outputs
available (boolean), reason code(s), visible message.
Two kinds of negative result:
- Input format error (empty or not HH:MM): no verdict, only the message from INPUT_ERRORS.
- Rule violation: verdict "Unavailable" with reason code and message.

INPUT_ERRORS:
- start: "Start time is empty or invalid (use HH:MM)."
- end: "End time is empty or invalid (use HH:MM)."
- now: "Current time is empty or invalid (use HH:MM)."

All rules are checked and every violated rule is collected in one `reasons` list (nothing short-circuits, src/domain/availability.ts lines 7-35).
Result shape: { kind: 'available' } or { kind: 'unavailable', reasons }. In the code a booking title is called `label`.

## Rules (in this order, source: src/domain/rules.ts)
| # | Code | Condition for violation | Message |
|---|---|---|---|
| 1 | timeRange | !(start >= 0 && end <= 1440) | Times must stay within 00:00-24:00 (0-1440 minutes). |
| 2 | endAfterStart | !(start < end) | End time must be after start time. |
| 3 | startAfterNow | !(start > now) | Start time must be strictly after the current time. |
| 4 | duration | end - start > 120 | Duration is ${duration} minutes - maximum allowed is 120 minutes. |
| 5 | blocked | room is blocked | ${roomName} is currently blocked by the administrator. |
| 6 | overlap | start < b.end && b.start < end | Overlaps existing booking "${label}" (${HH:MM}-${HH:MM}). |

Adjacent intervals (end of one = start of another) are NOT an overlap.
Mapping to AC: AC1 = rule 3, AC2 = rules 2 and 4, AC3 = rule 6, AC4 = rule 5.

## Data (fictional only; no login, no payment, no real database)
| Room id | Name | Blocked | Bookings (minutes) | Bookings (HH:MM) |
|---|---|---|---|---|
| 204 | Seminar Room 204 | no | Faculty Meeting 600-660 | 10:00-11:00 |
| 101 | Computer Lab 101 | no | Programming Lab 720-780 | 12:00-13:00 |
| 305 | Meeting Room 305 | no | none | - |
| B12 | Auditorium B12 | yes | none | - |

Defaults: start 11:00, end 12:00, now 09:00. MAX_DURATION = 120.

## Common test inputs (defined before implementation)
| # | Room | Start-End | Now | Expected |
|---|---|---|---|---|
| T1 | 305 | 12:10-12:50 | 09:00 | Available |
| T2 | 101 | 12:10-12:50 | 09:00 | Unavailable, overlap with Programming Lab 12:00-13:00 |
| T3 | B12 | 11:00-12:00 | 09:00 | Unavailable, blocked |
| T4 | 305 | 11:00-11:00 | 09:00 | Unavailable, endAfterStart (duration 0) |
| T5 | 305 | 11:00-13:01 | 09:00 | Unavailable, duration (121 min) |
| T6 | 305 | 08:00-08:30 | 09:00 | Unavailable, startAfterNow (past start) |
| T7 | 101 | 13:00-13:30 | 09:00 | Available (starts exactly when booking ends) |
| T7b | 101 | 11:00-12:00 | 09:00 | Available (ends exactly when booking starts) |
| T8 | all | run T1-T7b, then compare bookings before/after | 09:00 | Bookings unchanged |
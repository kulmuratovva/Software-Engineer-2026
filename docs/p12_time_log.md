# Practice #12 - Time log

Timer: phone stopwatch. I start it when I begin an activity and stop it when I switch to another one.

## Log (one row per work session)

| Date | Approach | Stage | Start | End | Minutes | What I did |
|---|---|---|---|---|---|---|
| 2026-11-27 | Code-based | Setup | 16:05 | 16:10 | 5 | Opened the Smart Campus project, ran the existing tests (11 files / 103 tests passed), wrote the Bolt read-only prompt |
| 2026-11-27 | Code-based | Implementation | 16:10 | 16:25 | 15 | Wrote the contract (docs/p12_contract.md); asked Bolt for a test plan; wrote src/domain/p12.contract.test.ts by hand |
| 2026-11-27 | Code-based | Debugging | 16:25 | 16:36 | 11 | Bolt plan had an outdated baseline (55 tests instead of 106); Bolt credits ran out before approval |
| 2026-11-27 | Code-based | Testing | 16:36 | 16:51 | 15 | Ran p12.contract.test.ts, full npm test, typecheck, lint; screenshots T1, T2, T3, T6, T7 in the running app |
| 2026-11-27 | Low-code | Setup | 17:02 | 17:09 | 7 | Signed up for Appsmith, created the app "My first application" |
| 2026-11-27 | Low-code | Implementation | 17:10 | 17:32 | 22 | Created JS Object Checker, added widgets (Select_Room, Input_Start, Input_End, Input_Now, Text_Status, Btn_Check, Text_Result, Table_Tests) |
| 2026-11-27 | Low-code | Debugging | 17:32 | 17:48 | 16 | Fixed problems found while running (Select options, Debug (6) panel) |
| 2026-11-27 | Low-code | Testing | 17:52 | 18:27 | 35 | Manual runs T1-T7b, Table_Tests, Deploy |

## Totals (filled at the end)

| Stage | Code-based, min | Low-code, min |
|---|---|---|
| Setup | 5 | 7 |
| Implementation | 15 | 22 |
| Debugging | 11 | 16 |
| Testing | 15 | 35 |
| Total | 46 | 80 |

- Tests passed: 9/9 (code), 9/9 (low-code: T1-T7b + T8 in Table_Tests)
- Unresolved defects: 0
- Review / export / versioning:
  - Code-based: Git (commits, tags p12-baseline, p12-code, p12-final, git diff)
  - Low-code: JSON export (lowcode/appsmith-export.json); version history / Git in my Appsmith plan: __ (check and write only what you see)

## Notes (facts only)

- Times were reconstructed from memory after the work; the stopwatch was not kept for every session.
- Baseline before Practice #12: 11 test files, 103 tests passed (screenshot, Task 1).
- Bolt read the rooms, rule order and messages correctly (checked against the code).
- Bolt expected 55 tests (47 existing + 8 new); the real baseline was 103, so the plan was outdated.
- Bolt credits ran out before I approved the changes; I wrote the test file manually from the plan.
- Appsmith: JS Object is named Checker; the app has no datasources and no keys.
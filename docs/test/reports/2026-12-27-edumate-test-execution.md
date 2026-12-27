# EduMate Test Execution Report

| Field | Details |
|---|---|
| Execution date | 2026-12-27 |
| Build | `1a85cea29ce42bd10f14797d5f639d4bf4f553e3` |
| Worktree branch | `kiwii1105-edumate-testing` |
| Unit/API environment | Python `unittest` + Flask test client + `EDUMATE_STORE=memory` |
| Manual environment | Local server `http://127.0.0.1:5018/` + `EDUMATE_STORE=memory` |

## Unit test and manual test

- **Unit test** verifies a small unit of code, such as overlap calculation, deadline classification or token validation. It does not verify the complete browser workflow.
- **API test** calls Flask endpoints directly and verifies status codes, permissions and state changes.
- **Manual test** is performed by a person through the interface and compares the observed behavior with the expected result.

## Unit/API execution

Repository command:

```sh
python -m unittest discover -s src -p 'test_*.py' -v
```

The first execution failed during module import because `SECRET_KEY` was not set and the app rejected startup outside debug mode. No code or repository file was changed. The suite was rerun with a test-only environment variable that is not used for any production or committed secret:

```sh
SECRET_KEY=test-only-secret-not-for-production EDUMATE_STORE=memory python -m unittest discover -s src -p 'test_*.py' -v
```

Windows PowerShell equivalent:

```powershell
$env:SECRET_KEY='test-only-secret-not-for-production'
$env:EDUMATE_STORE='memory'
python -m unittest discover -s src -p 'test_*.py' -v
```

**Actual result: 13 tests run, 13 passed, 0 failed, 0 skipped.**

The suite covered:

- Schedule overlap and adjacent-session boundary.
- Timetable grouping and sorting.
- Deadline classification/ranking and invalid input.
- MemoryStore enrollment, course, deadline and Q&A API flows.
- Registration role enforcement and second-lecturer ownership.
- Login/logout and profile creation.
- Security headers, private cache headers and config endpoint.
- Local signed-JWT validation for valid, expired, wrong-audience, wrong-issuer and wrong-signature tokens.

## Comparison with previous UI smoke report

| Previous case | Prior status | 2026-12-27 status |
|---|---|---|
| UI-01 Register and sign in as student/lecturer | Pass | Not rerun manually; no dedicated Firebase QA account/configuration was available |
| UI-02 Incorrect password | Pass | Not rerun manually |
| UI-03 Lecturer creates course/session/assignment | Pass | Covered partly by API tests; not rerun manually |
| UI-04 Student enrolls and opens timetable | Pass | Covered partly by API tests; not rerun manually |
| UI-05 Student completes assignment | Pass | Covered partly by API tests; not rerun manually |
| UI-06 Student posts question and lecturer replies | Pass | Covered partly by API tests; not rerun manually |
| UI-07 Cancel enrollment and reopen timetable | Pass | Covered partly by API tests; not rerun manually |
| UI-08 Sign out immediately after creating account | Fail | Not rerun manually; issue remains reported in the prior report, but this run has no new UI evidence |

The server root responded with HTTP 200 at the local URL. This is a reachability check, not a manual pass of the UI workflows. No production URL was opened or modified.

## Manual test checklist

Use a dedicated Firebase QA project and synthetic accounts. Do not run these steps against the public production URL. Keep `EDUMATE_STORE=memory` and confirm the server stays running. Fill `Actual`, `Evidence` and `Status` for each executed case.

| ID | Steps | Expected | Actual | Evidence | Status |
|---|---|---|---|---|---|
| MT-001 | Register a fresh synthetic student account with a valid name/email/password; register lecturer only through the dedicated QA setup. | Student account is created with student role; lecturer account displays lecturer role. |  |  | Not run |
| MT-002 | Sign in with a valid account, then sign in with an incorrect password. | Valid account opens the role dashboard; invalid password stays on sign-in and shows an error. |  |  | Not run |
| MT-003 | Sign in as lecturer, create a course, add Monday 07:00-09:00 session and an assignment. | Course, session and assignment appear with entered details. |  |  | Not run |
| MT-004 | Sign in as student, enroll in a course and open Timetable. | Enrolled course session appears on Monday. |  |  | Not run |
| MT-005 | Attempt to enroll in a course with Monday 08:30-10:00 while already enrolled in 07:00-09:00. | Enrollment is blocked with a clear overlap message. |  |  | Not run |
| MT-006 | Attempt back-to-back enrollment in Monday 09:00-11:00 after 07:00-09:00. | Enrollment succeeds because the sessions do not overlap. |  |  | Not run |
| MT-007 | Open Assignments; check overdue/today/soon/upcoming items and sorting. | Overdue first, then unfinished deadlines by due date; status labels match overdue, today, soon, upcoming. |  |  | Not run |
| MT-008 | Mark an assignment complete, reload, and mark it incomplete again. | State persists after reload and incomplete items return to the unfinished list. |  |  | Not run |
| MT-009 | As student, post a question; as lecturer, open Q&A and reply. | Reply appears in the student's thread and answer status changes appropriately. |  |  | Not run |
| MT-010 | Attempt a protected API/page without a session. | Protected data is not shown; anonymous request gets 401 where applicable. |  |  | Not run |
| MT-011 | Sign out after a new-account/sign-in flow. | Session ends and the Sign In form is displayed. |  |  | Not run |
| MT-012 | Sign out, press Back or reopen a protected page. | Protected data is not exposed after logout. |  |  | Not run |

## Defects and exclusions

- No new manual defect is claimed because UI workflows were not exercised with a confirmed Firebase QA account.
- The previous UI-08 defect remains: sign-out may show the Sign Up form instead of Sign In immediately after account creation.
- Production URL and credentials were not used.
- No repository source/test file was modified; this report was the only project-file change.

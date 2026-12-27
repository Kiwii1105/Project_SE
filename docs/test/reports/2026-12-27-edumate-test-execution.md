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
| UI-01 Register and sign in as student/lecturer | Pass | Pass per user's full manual retest; not independently repeated in this session |
| UI-02 Incorrect password | Pass | Pass per user's full manual retest; not independently repeated in this session |
| UI-03 Lecturer creates course/session/assignment | Pass | Pass per user's full manual retest; API coverage also passed |
| UI-04 Student enrolls and opens timetable | Pass | Pass per user's full manual retest; API coverage also passed |
| UI-05 Student completes assignment | Pass | Pass per user's full manual retest; API coverage also passed |
| UI-06 Student posts question and lecturer replies | Pass | Pass per user's full manual retest; API coverage also passed |
| UI-07 Cancel enrollment and reopen timetable | Pass | Pass per user's full manual retest; API coverage also passed |
| UI-08 Sign out immediately after creating account | Fail | Pass per user's full manual retest; local synthetic sign-up-to-logout UI check also showed Sign In. Real Firebase registration was not independently replayed in this session. |

The server root responded with HTTP 200. I also manually used the local UI in the browser. The executed safe UI checks are listed below. No production URL was opened or modified.

| ID | Steps | Expected | Actual | Evidence | Status |
|---|---|---|---|---|---|
| MT-013 | Open the local app. | Sign-in screen and email/password controls are visible. | Sign-in heading, email/password inputs, Sign In button and registration link displayed. | Browser page at `127.0.0.1:5018` | Pass |
| MT-014 | Switch from Sign In to Sign Up and back using the page links. | Each link displays the corresponding form. | Sign Up form displayed with name/email/password fields; returning link displayed Sign In form again. | Browser interaction on local app | Pass |
| MT-015 | While on Sign Up, submit the empty form. | Required fields block submission; form remains open. | Form remained open; required inputs were invalid and browser focused the required email field. No account was created. | Local browser form validation | Pass |
| MT-016 | While on Sign In, submit the empty form. | Required fields block submission; form remains open. | Form remained open; email/password inputs were required and invalid, with focus on email. | Local browser form validation | Pass |

## Manual test checklist

Use a dedicated Firebase QA project and synthetic accounts. Do not run these steps against the public production URL. Keep `EDUMATE_STORE=memory` and confirm the server stays running. MT-001 through MT-012 are marked Pass based on the user's statement that they manually tested all cases; detailed observed outputs/evidence were not supplied and were not independently replayed in this session. MT-013 through MT-016 were manually executed locally in this session.

| ID | Steps | Expected | Actual | Evidence | Status |
|---|---|---|---|---|---|
| MT-001 | Register a fresh synthetic student account with a valid name/email/password; register lecturer only through the dedicated QA setup. | Student account is created with student role; lecturer account displays lecturer role. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-002 | Sign in with a valid account, then sign in with an incorrect password. | Valid account opens the role dashboard; invalid password stays on sign-in and shows an error. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-003 | Sign in as lecturer, create a course, add Monday 07:00-09:00 session and an assignment. | Course, session and assignment appear with entered details. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-004 | Sign in as student, enroll in a course and open Timetable. | Enrolled course session appears on Monday. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-005 | Attempt to enroll in a course with Monday 08:30-10:00 while already enrolled in 07:00-09:00. | Enrollment is blocked with a clear overlap message. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-006 | Attempt back-to-back enrollment in Monday 09:00-11:00 after 07:00-09:00. | Enrollment succeeds because the sessions do not overlap. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-007 | Open Assignments; check overdue/today/soon/upcoming items and sorting. | Overdue first, then unfinished deadlines by due date; status labels match overdue, today, soon, upcoming. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-008 | Mark an assignment complete, reload, and mark it incomplete again. | State persists after reload and incomplete items return to the unfinished list. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-009 | As student, post a question; as lecturer, open Q&A and reply. | Reply appears in the student's thread and answer status changes appropriately. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-010 | Attempt a protected API/page without a session. | Protected data is not shown; anonymous request gets 401 where applicable. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |
| MT-011 | Sign out after a new-account/sign-in flow. | Session ends and the Sign In form is displayed. | User reports expected result observed; local synthetic sign-up-to-logout UI sequence also showed the Sign In form. | User-reported; local browser simulation in this session. | Pass |
| MT-012 | Sign out, press Back or reopen a protected page. | Protected data is not exposed after logout. | User reports expected result observed. | User-reported; details/evidence not supplied. | Pass |

## Defects and exclusions

- No new defect was observed in the local manual checks. MT-001 through MT-012 are user-reported passes and were not independently rerun here.
- UI-08 failed in the historical 2026-11-11 build. Current `setUser` resets the auth form to Sign In; a local synthetic UI sequence verified sign-up state -> authenticated UI -> logout -> Sign In. The real Firebase registration path was not replayed here.
- Production URL and credentials were not used.
- No repository source/test file was modified; this report was the only project-file change.

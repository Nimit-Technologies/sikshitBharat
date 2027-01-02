# Sikshit Bharat – Student Module Flow

**Diagram (Eraser):** <https://app.eraser.io/workspace/QGv6GEMqPMMxkEMreV00?diagram=R-KwbFrvwi2h-elBq3ye&layout=canvas>

Version: v4.1 (29 Dec 2026). Related: [er-diagram.md](er-diagram.md) (data model), [student-screens.md](student-screens.md) (screens and field rules), [README.md](README.md) (open issues).

## Changes in v4 and v4.1

- Added the **thank-you step**: the admin sets the message, the student clicks Send on the Funding screen, and the donor is notified.
- Added **draft expiry**: after 30 days without submitting, the application status becomes EXPIRED and the student starts a new draft.
- Guardian consent is by OTP only; the **paper form was dropped** on 29 Dec 2026. The verifier confirms shared-phone consent.
- Added a **drop before enrolling** path (Funded → Dropped) and a **Funds released** step. Unpaid money returns to the pool (Allocation status RELEASED).

## Part 1: Eligibility and sign-up

1. A visitor chooses student or donor. Donors go straight to donor sign-up.
2. Students answer: class, target exam, Class 10 %, income, state. They can optionally fetch Class 10 marks from DigiLocker.
3. **Eligible?** Exam-wise Class 10 minimum, income up to 3 lakh, at most 1 drop year.
   - No: "Not eligible", and the student changes their answers.
   - Yes: check for an approved institute for that exam and state.
4. **Institute near?**
   - Yes: Google sign-up (the only method), then OTP mobile verification.
   - No: request the institute or join the waitlist. The student signs up first. A student who chose the waitlist ends here until an institute is added (notified by SMS and email).

### Where students land

| Who                                       | Goes to                                                             |
| ----------------------------------------- | ------------------------------------------------------------------- |
| New student, mobile verified              | My application, or the waitlist if they chose it                    |
| Returning student                         | Home, or the waitlist if this browser tab still knows they chose it |
| Signed-in student opening a sign-up page  | Home                                                                |
| Signed-out visitor opening a private page | Sign in                                                             |

## Part 1, Step 1: Guardian and consent

- A draft starts and lasts **30 days** (SMS reminder 3 days before). If it expires, status becomes EXPIRED; it cannot be reopened, and the student starts a new draft with fresh consent.
- Step 1 collects date of birth and the guardian's name, relationship and mobile.
- **18 or older?**
  - Yes: self-consent (checkbox plus photo choice).
  - No: is the guardian mobile the same as the student's?
    - Different: guardian OTP plus photo choice.
    - Same: the guardian types their name, makes a declaration and does an OTP.
- The photo choice has no default and no consent box is pre-ticked.
- All paths end at **Consent done**, which opens steps 2–7.
- Until then steps 2–7 are locked, from the step list, the dashboard links and the address bar. Every step also needs the eligibility answers and a verified mobile; a student without them is asked for those first.

## Part 2: Steps 2–7

| Step                | What happens                                                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2. About you        | Personal, contact, address, guardian extras                                                                                                                                |
| 3. School and marks | DigiLocker or typed                                                                                                                                                        |
| 4. Course           | Institute, course, batch (exam from the eligibility gate). If the institute is not listed, the student requests it (fee, instalments, receipt) and keeps filling the form. |
| Fee need            | Course fee (auto from the fee list) + other costs − deductions                                                                                                             |
| 5. Documents        | Upload or DigiLocker                                                                                                                                                       |
| 6. Story            | The student's story                                                                                                                                                        |
| 7. Review           | Review and confirm the details are true                                                                                                                                    |

**Checks** (consent, all documents, institute approved): if anything is missing the student returns to review. If all pass, the application is submitted.

## Part 2: Verification

The verifier calls the student and guardian, and confirms shared-phone consent. Outcomes:

- **More info:** the student fixes only the listed items and resubmits.
- **Reject:** a reason is given, and the student can apply next year.
- **Approve:** the verified need is set.

## Part 3: Funding

- Approved → listed for donors → partly or fully funded.
- **Thank you:** the admin sets the message, the student clicks Send on the Funding screen, and the donor is notified.
- **Instalment due and funded?**
  - No: wait for funding.
  - Yes: payout to the institute per instalment, and the student is **Enrolled**.
- **Change exam:** once, only before any fee is paid, and the verifier or an admin approves. It goes back to the verifier to re-check the need.
- **Drop before enrolling:** an admin marks the student Dropped, and unused funds are released back to the pool.

## Part 3: Progress

- **Monthly update** is due by the 7th.
- **Attendance ≥ 75%?**
  - Yes: go to "Course over?".
  - No: flagged **At risk**. An admin may mark the student **Dropped** (end state, funds released), or the flow continues to "Course over?".
- **Course over?**
  - No: next monthly update.
  - Yes: **final outcome** (entered once), then **Completed**.

## Not built yet

The student screens use the API for everything above, except:

- **DigiLocker:** its button is switched off. Students type their marks and upload their documents.
- **SMS reminders:** nothing is sent before a draft expires, when an institute is added for the waitlist, or when a monthly update is due.
- **Half-filled steps:** the API saves only complete steps. Unsaved answers to "About you" stay in the browser tab; other steps have to be finished before leaving the page.
- **Staff side:** approving institutes, verifying, listing, payouts and thank-you messages have no screens yet, so an application stays "Under verification" until its status is changed in the database.

## Not yet in the flow

These come from the screens but have no path in the diagram yet. Details in [README.md](README.md#open-issues).

- **Under verification** state between Submitted and the verifier's decision (shown on the Info requested timeline).
- **Cancel after approval** for false information (Review screen warns about it).
- **Appeal** within 15 days after rejection (Not approved screen).

## Flow to data model

| Flow stage              | Entities                                                                 |
| ----------------------- | ------------------------------------------------------------------------ |
| Eligibility questions   | EligibilityCheck, EligibilitySetting                                     |
| Waitlist                | InstituteWaitlist                                                        |
| Consent paths           | Consent (SELF, GUARDIAN, GUARDIAN_SHARED_PHONE; OTP, declaration)        |
| Steps 2–7               | StudentProfile, Guardian, Education, Application, FeeComponent, Document |
| Request institute       | InstituteRequest                                                         |
| Verification            | VerificationAssignment, InfoRequest, ApplicationStatusHistory            |
| Funding and payout      | Allocation, Payout, LedgerEntry                                          |
| Thank you               | ThankYouNote, Outbox                                                     |
| Change exam             | ExamSwitchRequest                                                        |
| Monthly update          | ProgressEntry                                                            |
| Final outcome           | FinalOutcome                                                             |
| Funds released          | Allocation (RELEASED), LedgerEntry                                       |
| Draft expiry, reminders | Application (EXPIRED), Outbox                                            |

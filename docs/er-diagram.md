# Sikshit Bharat – ER Diagram

**Diagram (Eraser):** <https://app.eraser.io/workspace/OBwSBY43iKPaWZpmSn0O?diagram=m9yjqLOg86tMOqdyWwTl&layout=canvas>

Version: student screens v3, paper form removed (29 Dec 2026). 34 entities in seven groups.

**Prisma schema:** [server/src/prisma/schema/](../server/src/prisma/schema/), one file per area. The Eraser diagram matches it (updated 29 Dec 2026); section 9 records what changed from the original design.

Related: [student-flow.md](student-flow.md) (flow), [student-screens.md](student-screens.md) (screens and field rules), [README.md](README.md) (open issues).

## Decisions

1. **ThankYouNote:** the admin writes the message; the student clicks "Send Thank You"; it is delivered to the donor via `Outbox`. Admin-managed only.
2. **Leaderboard / share card:** out of current scope, no table.
3. **Institutes** are managed only by admin: no institute login, no `InstituteUser` table.

## 1. Auth and shared

| Entity            | Purpose                                                                                                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| User              | The one login identity. Clerk, Google sign-in only. Stores `clerkId`, `email`, optional OTP-verified `phone`, `role` (DONOR / STUDENT / VERIFIER / ADMIN), terms version accepted.                                                                   |
| EligibilityCheck  | The student's eligibility answers: student type, exam, Class 10 %, income band, state; result in `eligible` + `failedRules`. The public check saves nothing; answers are saved only after sign-up, so `userId` is always set and there is no expiry. |
| InstituteWaitlist | Student who passed the check but has no approved institute for their exam and state; notified later (`notifiedAt`).                                                                                                                                  |
| RoleChange        | History of role changes (who changed whom, from/to role).                                                                                                                                                                                            |
| Address           | Shared address table (students, donors, institutes, schools).                                                                                                                                                                                        |

## 2. Student

- **StudentProfile** – 1:1 with User. Name as on Class 10 certificate, `dob` (decides consent type), gender, caste category, story (100–500 chars) with moderation status.
- **Guardian** – 1:1 with the student. Relationship and mobile (may equal the student's; the verifier confirms).
- **Application** – core entity, one per student per `academicYear`.
  - `status`: DRAFT / EXPIRED / SUBMITTED / INFO_REQUESTED / APPROVED / REJECTED / LISTED / FUNDED / ENROLLED / COMPLETED / DROPPED.
  - Wizard state: `currentStep` (1–7), `draftExpiresAt` (30 days; then status EXPIRED and the student starts a new draft), `truthDeclaredAt`.
  - Money: `verifiedNeed`, `fundedAmount` (CHECK funded ≤ need). Partly funded = LISTED with `fundedAmount` > 0.
  - Per-year snapshots: student type, drop years, income band.
  - Links to `EligibilityCheck` and the chosen `Batch`.
  - `applicationNo` (e.g. SB-2026-00142) is display only.
- **Consent** (1:1) – types SELF (18+), GUARDIAN, GUARDIAN_SHARED_PHONE; methods OTP and shared-phone declaration (empty for SELF). `verifierConfirmedAt` is required for shared phone.
- **Education** (1:1) – school, Class 10 details, Class 12 details (droppers). Own school Address.
- **FeeComponent** – many per application. `kind` COST or DEDUCTION. Course fee is copied from Batch (read-only). Optional proof Document. An OTHER deduction has a `label`.
- **Document** – uploads and DigiLocker files. `sha256` (indexed), income proof fields, `issueDate` must be after the admin cut-off.
- **InstituteRequest** – request for an institute not yet in the catalogue, with proof and a fee the verifier checks.
- **ExamSwitchRequest** – request to move to another exam and batch, decided by an admin.
- **ProgressEntry** – monthly (unique per application and month): attendance, tests, scores, rank, mentor remark, status (Active / At risk / Dropped).
- **FinalOutcome** (1:1) – attempted, qualified, score or rank, college admitted.

## 3. Verification

- **VerificationAssignment** – assigns an application to a verifier, who records a recommendation.
- **InfoRequest** – verifier asks the student to fix sections or documents; holds the reply.
- **ApplicationStatusHistory** – audit trail of status transitions.

## 4. Catalogue and institute (admin-managed only)

Institute → Course (exam, duration) → Batch (dates, mode, seats, fee) → Instalment (1–4 per batch, unique by number).
**InstituteBankAccount** – account holder name, account number, IFSC, cancelled-cheque Document, `verified` flag.

## 5. Donor and money

- **DonorProfile** – 1:1 with User; public or anonymous.
- **Package** – admin-defined donation amount.
- **Donation** – Razorpay payment. `razorpayOrderId` is required and unique (the idempotency key for checkout and webhooks); `razorpayPaymentId` is unique and optional. Tied to a donor and a package.
- **Allocation** – splits a donation to an application. Status RESERVED / CONFIRMED / RELEASED, with expiry.
- **ThankYouNote** – 1:1 with Allocation. Admin writes `message` (`setById`); student sends (`sentById`, `sentAt`); status READY → SENT.
- **Payout** – pays the institute bank account for one Instalment (`instalmentId` required, unique per application). `idempotencyKey` is unique and is sent to the payout provider; `providerPayoutId` is unique. A compound foreign key (`bankAccountId`, `instituteId`) makes sure the bank account belongs to the institute.
- **LedgerEntry** – double-entry ledger. `account` is an enum: GATEWAY / DONATION_POOL / ALLOCATED / PAID_OUT / REFUNDED. Signed paise, never zero. The entries of one `txnId` must sum to zero (checked at commit). Append-only: corrections are reversing entries. Links to a donation, allocation or payout.

## 6. Admin

- **EligibilitySetting** – per-exam rules: max income (default 3 lakh), min Class 10 % (60; NEET 70), max drop years (1), income-certificate cut-off date. Null exam = default row.
- **AuditLog** – actor, action, entity, before/after JSON.
- **OtpThrottle** – per mobile number: last code sent, wrong tries and lock time. Not linked to anything.
- **Outbox** – reliable async queue for emails and notifications (attempts, status).

## 7. Main flows

1. **Screening and sign-up:** public eligibility check (nothing saved) → sign up → EligibilityCheck saved → StudentProfile, or InstituteWaitlist.
2. **Application:** StudentProfile → Application (picks a Batch) → Education, Consent, FeeComponent, Document over 7 steps.
3. **Verification:** VerificationAssignment, InfoRequest rounds, ApplicationStatusHistory; sets `verifiedNeed`.
4. **Funding:** Donation → Allocation (`fundedAmount`) → ThankYouNote.
5. **Payment:** Payout per Instalment to the verified bank account; LedgerEntry records every movement.
6. **After funding:** monthly ProgressEntry, then FinalOutcome.

## 8. Things to check

Gaps found against the screens are listed in [README.md](README.md#open-issues). Smaller model notes:

- Enum values are defined in the Prisma schema files (filled in from the screens and field list where the diagram only says "enum").
- `Application.studentType` and `incomeBand` duplicate EligibilityCheck by design ("per year"); they can drift apart.
- `Document.instituteId` has no stated purpose (probably invoices and bank documents).
- `ThankYouNote` reaches the donor via Allocation → Donation → DonorProfile (no `donorId` needed).
- `Outbox` is not linked to anything; targets live inside `payload`.

## 9. Changes from the original design

What the schema changed from the first version of the diagram. The Eraser diagram now shows the schema version.

| Where                        | Now                                                                                         | Originally                                                        | Why                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `User.role`                  | DONOR / STUDENT / VERIFIER / ADMIN                                                          | not listed                                                        | No institute login (decision 3); verifiers need a role.                                          |
| `EligibilityCheck`           | `userId` required, no `expiresAt`                                                           | `userId` null until sign-up, expires in 24 hours                  | Nothing is saved before sign-up, matching the screen text.                                       |
| `User.email`                 | optional                                                                                    | required                                                          | The Clerk webhook can send it empty.                                                             |
| `User.name`                  | present                                                                                     | not listed                                                        | Copied from Clerk.                                                                               |
| `InstituteBankAccount`       | adds `accountHolderName`, `accountNumber`                                                   | `ifsc` only                                                       | Payouts need the account number.                                                                 |
| `Donation.razorpayPaymentId` | unique, optional                                                                            | unique                                                            | The row exists before payment.                                                                   |
| `InstituteWaitlist`          | unique per user + exam + state                                                              | no rule                                                           | Prevents duplicate waitlist entries.                                                             |
| Links to `User`              | uploader, verifier, decider, creator, changer                                               | fields only, no lines                                             | So each "who did it" field has a real foreign key.                                               |
| Step fields                  | mostly optional                                                                             | not marked                                                        | Filled step by step; the API enforces them.                                                      |
| `Donation.razorpayOrderId`   | required, unique                                                                            | not listed                                                        | Idempotency key: a webhook retry can't create a second donation.                                 |
| `Payout`                     | `instalmentId` required; `installmentNo` removed; adds `idempotencyKey`, `providerPayoutId` | `installmentNo` and `instalmentId`                                | One source of truth per instalment; retries can't pay twice.                                     |
| `Payout` → bank account      | compound key (`bankAccountId`, `instituteId`)                                               | `bankAccountId` only                                              | Money can't go to another institute's account.                                                   |
| `LedgerEntry.account`        | enum                                                                                        | string                                                            | Prevents typos in account names.                                                                 |
| `Consent`                    | OTP or shared-phone declaration                                                             | also `PAPER_FORM`, `formDocumentId` and a `CONSENT_FORM` document | Paper consent was dropped on 29 Dec 2026 (migration `20261229090000_remove_paper_form_consent`). |
| `Application.version`        | added                                                                                       | not listed                                                        | Optimistic lock for concurrent edits.                                                            |

Rules held in the database (CHECKs and triggers added by hand to the migration SQL; Prisma can't show them):

- `fundedAmount <= verifiedNeed`.
- Every amount is > 0 (Donation, Allocation, Payout, Package, FeeComponent, Instalment, InstituteRequest.courseFee). Counts and fees are ≥ 0. LedgerEntry amount ≠ 0.
- Ranges: `currentStep` 1–7, instalments 1–4, percentages 0–100, CGPA 0–10.
- Row shape:
  - a FeeComponent COST has a `component` and a DEDUCTION has a `deductionType`
  - a shared-phone consent has the typed name and the declaration time
  - a Document has exactly one owner (an application or an institute)
- Ledger: each `txnId` sums to zero at commit, and UPDATE/DELETE are blocked.

Rules held in application code (inside a transaction with row locks):

- A donation's allocations total no more than the donation: lock the Donation row (`SELECT … FOR UPDATE`).
- `fundedAmount` changes only by an atomic increment (`fundedAmount = fundedAmount + x`) in the same transaction as the Allocation and its ledger entries.
- Payouts total no more than `fundedAmount`: lock the Application row.
- PIN matches district, income certificate after the cut-off: validation.

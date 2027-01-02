# Sikshit Bharat – Design Docs

| Doc                                                                        | Source                                                                                                                              |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| [er-diagram.md](er-diagram.md) – data model (34 entities)                  | [Eraser ER diagram](https://app.eraser.io/workspace/OBwSBY43iKPaWZpmSn0O)                                                           |
| [student-flow.md](student-flow.md) – student module flow (v4.1)            | [Eraser flow diagram](https://app.eraser.io/workspace/QGv6GEMqPMMxkEMreV00)                                                         |
| [student-screens.md](student-screens.md) – 29 screens and field rules (v3) | [Screen canvas](https://claude.ai/artifact/1Y3B7Js2Bur2gnTeWquJsF), [Field list](https://claude.ai/artifact/A9wKjHU4WLM26KVgXMBSv4) |

Last cross-checked: 21 Dec 2026 (all four sources read in full). On 29 Dec 2026 all four sources and these docs were updated for decisions 5–8.

## Decisions

1. **Thank-you note:** the admin writes the message; the student clicks Send on the Funding screen; it is delivered to the donor via `Outbox`.
2. **Leaderboard / share card:** out of current scope.
3. **Institutes:** managed only by admin. No institute login, no `INSTITUTE` role, no `InstituteUser` table.
4. **Eligibility answers** are saved only after sign-up. The public check stores nothing (`EligibilityCheck.userId` required, no expiry).
5. **Guardian consent** is by OTP only; the signed paper form was dropped (29 Dec 2026).
6. **Waitlist** needs sign-in (29 Dec 2026).
7. **Signed-in students** land on `/student/home` and never see the sign-up pages. The homepage `/` stays open to everyone (29 Dec 2026).
8. **Website header and footer** are hidden inside the application and the dashboard, which link back to the website themselves (29 Dec 2026).

The Prisma schema is in [server/src/prisma/schema/](../server/src/prisma/schema/), one file per area.

## Open issues

Found by comparing the screens with the ER and flow diagrams.

| #   | Issue                                                                                                                                                                          | Where seen                           | Suggested fix                                                                              |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------ |
| 1   | ~~**New draft blocked.**~~ **Resolved:** the expired row is used again, with fresh consent.                                                                                    | Draft expired screen, ER             | Done.                                                                                      |
| 2   | **No "Under verification" status.**                                                                                                                                            | Info requested timeline, ER `status` | Add `UNDER_VERIFICATION` between SUBMITTED and the decision.                               |
| 3   | **Cancel after approval.** Review warns false information cancels the application; no status or flow path.                                                                     | Review screen                        | Add `CANCELLED` status and an admin path from Approved / Listed / Funded → Funds released. |
| 4   | **Appeal after rejection.** "Reply within 15 days with the right document."                                                                                                    | Not approved screen                  | Decide: support ticket only, or an appeal record + path back to the verifier.              |
| 5   | **Payout amounts ≠ batch instalments.** Fee ₹60,000 in 2 instalments, but payouts are 2 × ₹27,000 from the verified need. Also 27,000 + 27,000 = 54,000, not the ₹55,000 need. | Home (enrolled), Exam/course/fee     | Keep per-application amounts on `Payout`; fix the screen example.                          |
| 6   | **General-pool thank-you.** Funding shows "₹16,000 from the general pool" with a sent note; a pool amount may come from several donors.                                        | Funding screen                       | Decide: one note per allocation (per donor) or per amount shown.                           |
| 7   | **Verifier note on a monthly update** has no field.                                                                                                                            | Progress screen                      | Add `verifierNote` to `ProgressEntry`.                                                     |
| 8   | ~~**Monthly update draft** has no flag.~~ **Resolved:** `submittedAt = null` is a draft, which may be half filled in.                                                          | Monthly update screen                | Done.                                                                                      |
| 9   | **Photo choice re-consent.** Changing it needs guardian approval again; Consent is one row per application.                                                                    | Story screen                         | Allow a new Consent version, or log photo-consent changes.                                 |
| 10  | ~~**Eligibility saved before sign-up?**~~ **Resolved:** saved only after sign-up (decision 4); ER diagram and schema updated.                                                  | Eligibility screen, ER               | Done.                                                                                      |
| 11  | **Exam change limit** wording: "once a year" (field list) vs "once" (flow).                                                                                                    | Field list, flow                     | Use "once a year" everywhere.                                                              |
| 12  | **Reminders not listed:** draft expiry (3 days before), waitlist notice, exam-result reminder, monthly update due.                                                             | Several screens                      | List them as `Outbox.type` values.                                                         |
| 13  | ~~**Enum values missing.**~~ **Resolved:** all defined in the Prisma schema and shown in the ER diagram (`Role` is DONOR / STUDENT / VERIFIER / ADMIN).                        | ER                                   | Done.                                                                                      |

# Sikshit Bharat – Student Screens (desktop) v3

**Screens (Claude design canvas):** <https://claude.ai/artifact/1Y3B7Js2Bur2gnTeWquJsF>
**Field list (Claude doc):** <https://claude.ai/artifact/A9wKjHU4WLM26KVgXMBSv4>

29 desktop screens (1280 px wide) on four pages. The field list gives every input's type, options, whether it is required, and its rule; it was checked against all 28 screens on 21 Dec 2026, and updated with the canvas on 29 Dec 2026. Related: [er-diagram.md](er-diagram.md), [student-flow.md](student-flow.md), [README.md](README.md) (open issues).

## Changes from v2

- Target exam and state are asked at the eligibility gate; new "No institute near you" screen.
- Guardian and consent is step 1, before any other personal details.
- Shared phone: guardian types name + declaration + OTP. The paper form was dropped on 29 Dec 2026; guardians approve by OTP only.
- 12 steps merged into 7.
- Course fee fills from the institute's fee list; the separate fee letter upload is removed.
- Optional DigiLocker for Class 10 marks and documents.
- Added: Draft expired screen, Send thank you on Funding.

## Changes since v3 (29 Dec 2026)

The canvas and the field list include these changes. Three states have no screen of their own on the canvas, only a note: locked dashboard links, Home before submitting, and the hidden website header.

- No paper form. No consent box is pre-ticked, and the photo choice has no default.
- The waitlist needs sign-in.
- The website header and footer are hidden on the application and dashboard screens (07–26). Their top bar has the profile picture; links lead to the website and, from the application, to the dashboard.
- Dashboard links to steps 2–5 (Profile, Education, Fee need, Documents) stay locked until consent.
- Home shows "You haven’t submitted your application yet" until step 7 is done.
- New screen 28, Change answers (`/student/edit-answers`): the eligibility questions for a signed-in student, opened from the waitlist, step 4, or a step that needs them.

## Global rules

- **Uploads:** PDF, JPG or PNG, up to 5 MB. File type checked from content; duplicates caught by hash.
- **Mobile:** +91, 10 digits starting 6–9. Unique per user; sharing a phone with a parent is allowed.
- **OTP:** 6 digits, expires in 5 min, resend after 30 sec, 5 wrong tries = 15 min lock.
- **Sponsors see:** first name + surname initial, class, state, district, exam, institute, course, verified need and amount left, Class 10 marks band, income band, story, photo (only if allowed).
- **Sponsors never see:** full name, phone, email, address, Aadhaar, income documents, school ID, teacher details.
- **Students never see** sponsor names; thank-you notes reach donors without the student's contact details.
- Consent text version: v1.1 (also sent to the guardian by SMS).

## Page 1 · Eligibility and sign-up

| #   | Screen                | Inputs and rules                                                                                                                                                                                                                                                                                                                        |
| --- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01  | Welcome               | Choose "I am a student" or "I want to sponsor" (individuals, companies, NGOs, MPs/MLAs). "I already have an account" link.                                                                                                                                                                                                              |
| 02  | Eligibility check     | Class (11 / 12 / Dropper); Class 12 passing year (droppers; 2024 or earlier = not eligible); target exam (JEE / NEET / CUET); Class 10 % (≥ 60, NEET ≥ 70); family income band (> ₹3 lakh = not eligible); state; optional DigiLocker fetch. Says "Nothing is saved until you sign up". Result shows the number of approved institutes. |
| 03  | Not eligible          | Same fields with errors; "Change my answers".                                                                                                                                                                                                                                                                                           |
| 04  | No institute near you | "Sign up and request my institute" or "Tell me when one is added". Requests answered in about 7 working days.                                                                                                                                                                                                                           |
| 05  | Sign up with Google   | Terms checkbox, starts unticked, links to Terms and Privacy Policy (Google button disabled until ticked); Continue with Google (Clerk). Email comes verified from Google.                                                                                                                                                               |
| 06  | Verify mobile         | Mobile + OTP (rules above).                                                                                                                                                                                                                                                                                                             |
| 27  | On the waitlist       | Needs sign-in. No inputs. Notified by SMS and email; place kept until an institute is added.                                                                                                                                                                                                                                            |
| 28  | Change answers        | Needs sign-in. Same fields as screen 02, already filled in. "Save answers" or "Cancel".                                                                                                                                                                                                                                                 |

## Page 2 · Guardian and consent (step 1)

| #   | Screen                | Inputs and rules                                                                                                                                                                                                                  |
| --- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 07  | My application        | No inputs. 7 steps; 2–7 locked until consent. Draft kept 30 days, SMS 3 days before expiry (needs the API; for now the draft lives in the browser tab).                                                                           |
| 07b | Draft expired         | No inputs. Cannot be reopened; new draft for the same year needs fresh consent.                                                                                                                                                   |
| 08  | Step 1 (under 18)     | Date of birth (decides the variant); guardian first/last name, relationship (Mother / Father / Legal guardian / Grandparent / Sibling / Other), mobile (different from student's); photo choice (guardian decides); guardian OTP. |
| 09  | Step 1 (shared phone) | As above, plus guardian types full name (must match) and declaration checkbox; OTP to the shared number. Verifier calls before approval.                                                                                          |
| 10  | Step 1 (18 or older)  | Same guardian details (verifier may call); photo choice by the student; "I am 18 or older and agree" checkbox.                                                                                                                    |

## Page 3 · Steps 2–7

| #   | Screen                      | Inputs and rules                                                                                                                                                                                                                                                                                                                                               |
| --- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11  | Step 2 About you            | Names as on Class 10 certificate; gender; caste category (optional); read-only: DOB, student type, income band, Class 12 year, mobile, email, state, country. Alternate mobile must differ from student and guardian. Address: line 1, line 2, landmark, district, city, PIN (must match district). Guardian email, occupation, Aadhaar last 4 (all optional). |
| 12  | Step 3 School and marks     | Class 10 from DigiLocker (read-only) or typed: board, roll no, % or CGPA (CBSE CGPA × 9.5, both saved), passed in. Class 12 for droppers. School name, state, district, city, board, medium, school type; optional affiliation no, roll no, teacher name/phone (never shown to sponsors).                                                                      |
| 13  | Step 4 Exam, course and fee | Exam read-only + Change; CUET subjects (CUET only). Search approved institutes in the student's state; course; batch (seat not held). Course fee read-only from the fee list. Other costs with proof; deductions (discount, other scholarship, family contribution). Requested need = costs − deductions; verifier sets the final verified need.               |
| 14  | Request an institute        | Name, city, district, phone, contact person, exam (read-only), course name, course fee, instalments (1–4), receipt or brochure. Application can't be submitted until approved.                                                                                                                                                                                 |
| 15  | Step 5 Documents            | DigiLocker fetch; Class 10 marksheet + cert no (unless fetched); Class 12 (droppers); masked Aadhaar + last 4; income proof; school ID + number; bonafide + cert no; photo; caste certificate (if category chosen).                                                                                                                                            |
| 16  | Income proof                | Proof type (Income certificate / Salary slip / ITR); certificate no (label changes per type); annual income (≤ ₹3,00,000, must match band); issue date (after admin cut-off, now 1 Apr 2026).                                                                                                                                                                  |
| 17  | Step 6 Your story           | 100–500 characters; no phone, address or full name; admin reviews. Photo choice read-only (changing it needs guardian approval again).                                                                                                                                                                                                                         |
| 18  | Step 7 Review               | "I confirm all information is true" (false information cancels the application). Submit only when consent, all documents and an approved institute are in place.                                                                                                                                                                                               |

## Page 4 · After submit

| #   | Screen          | Inputs and rules                                                                                                                                                                             |
| --- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 19  | Info requested  | Timeline: Submitted → Under verification → Info requested → Verified → Listed → Partly/Fully funded → Enrolled. Only requested items open; reply goes to the same verifier.                  |
| 20  | Not approved    | No inputs. Reason shown; can reapply next year; "reply within 15 days with the right document" via support.                                                                                  |
| 21  | Change exam     | New exam, institute, course and batch, reason. Once a year, before any fee is paid; verifier or admin approves; home shows "Switch requested".                                               |
| 22  | Home (enrolled) | No inputs. Funding progress, instalments paid / waiting, next progress task, institute, documents, fee need.                                                                                 |
| 23  | Progress        | No inputs. Sponsors see progress. Monthly entries: on time / late / low attendance flag, verifier notes.                                                                                     |
| 24  | Monthly update  | Attendance %, tests taken, average score %, rank (optional), subject scores (per exam template), mentor's remark, report upload, comment. Due by the 7th, editable until then, "Save draft". |
| 25  | Exam result     | Took the exam?; score/rank; qualified?; college (optional); scorecard (if qualified). Submitted once; "remind me" if result not out.                                                         |
| 26  | Funding         | Verified need / funded / remaining; amounts received (sponsor or general pool). One thank-you note per amount: admin message, read-only, Send once; status Ready to send / Sent.             |

-- Guardian consent is given by OTP or by the shared-phone declaration. The signed paper form is gone.
-- One transaction: if a Consent or Document row still uses a removed value, the type change fails
-- and nothing is changed.
BEGIN;

-- Hand-written checks that use "method". A check blocks changing the column's type, so the
-- shared-phone one is dropped here and added back below. The paper-form one is not needed any more.
ALTER TABLE "Consent" DROP CONSTRAINT "Consent_paper_form_shape";
ALTER TABLE "Consent" DROP CONSTRAINT "Consent_shared_phone_shape";

-- AlterEnum
CREATE TYPE "ConsentMethod_new" AS ENUM ('OTP', 'SHARED_PHONE_DECLARATION');
ALTER TABLE "Consent" ALTER COLUMN "method" TYPE "ConsentMethod_new" USING ("method"::text::"ConsentMethod_new");
ALTER TYPE "ConsentMethod" RENAME TO "ConsentMethod_old";
ALTER TYPE "ConsentMethod_new" RENAME TO "ConsentMethod";
DROP TYPE "ConsentMethod_old";

-- AlterEnum
CREATE TYPE "DocumentType_new" AS ENUM ('CLASS10_MARKSHEET', 'CLASS12_MARKSHEET', 'AADHAAR_MASKED', 'INCOME_PROOF', 'SCHOOL_ID', 'BONAFIDE', 'PHOTO', 'CASTE_CERTIFICATE', 'FEE_PROOF', 'INSTITUTE_FEE_RECEIPT', 'PROGRESS_REPORT', 'SCORECARD', 'CANCELLED_CHEQUE', 'INVOICE');
ALTER TABLE "Document" ALTER COLUMN "type" TYPE "DocumentType_new" USING ("type"::text::"DocumentType_new");
ALTER TYPE "DocumentType" RENAME TO "DocumentType_old";
ALTER TYPE "DocumentType_new" RENAME TO "DocumentType";
DROP TYPE "DocumentType_old";

-- DropForeignKey
ALTER TABLE "Consent" DROP CONSTRAINT "Consent_formDocumentId_fkey";

-- DropIndex
DROP INDEX "Consent_formDocumentId_key";

-- AlterTable
ALTER TABLE "Consent" DROP COLUMN "formDocumentId";

-- Same check as before.
ALTER TABLE "Consent" ADD CONSTRAINT "Consent_shared_phone_shape" CHECK (
  "method" <> 'SHARED_PHONE_DECLARATION' OR
  ("type" = 'GUARDIAN_SHARED_PHONE' AND "guardianTypedName" IS NOT NULL AND "declarationAcceptedAt" IS NOT NULL)
);

COMMIT;

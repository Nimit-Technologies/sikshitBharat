-- AlterEnum
ALTER TYPE "DeductionType" ADD VALUE 'OTHER';

-- AlterTable: null when a student of 18 or older gives consent without an OTP
ALTER TABLE "Consent" ALTER COLUMN "method" DROP NOT NULL;

-- AlterTable
ALTER TABLE "FeeComponent" ADD COLUMN     "label" TEXT;

-- AlterTable: a draft update (submittedAt is null) can be saved half filled in
ALTER TABLE "ProgressEntry" ALTER COLUMN "attendancePct" DROP NOT NULL,
ALTER COLUMN "testsTaken" DROP NOT NULL,
ALTER COLUMN "avgScorePct" DROP NOT NULL;

-- CreateTable
CREATE TABLE "OtpThrottle" (
    "mobile" TEXT NOT NULL,
    "lastSentAt" TIMESTAMP(3),
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "lockedUntil" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OtpThrottle_pkey" PRIMARY KEY ("mobile")
);

-- =====================================================================
-- Hand-written: Prisma cannot express these and ignores them in later diffs.
-- =====================================================================

-- The running number in Application.applicationNo (SB-2026-00142)
CREATE SEQUENCE "application_no_seq";

-- Only self-consent may leave the method empty
ALTER TABLE "Consent" ADD CONSTRAINT "Consent_method_shape" CHECK ("type" = 'SELF' OR "method" IS NOT NULL);

-- A submitted update is complete
ALTER TABLE "ProgressEntry" ADD CONSTRAINT "ProgressEntry_submitted_shape" CHECK (
  "submittedAt" IS NULL OR
  ("attendancePct" IS NOT NULL AND "testsTaken" IS NOT NULL AND "avgScorePct" IS NOT NULL)
);

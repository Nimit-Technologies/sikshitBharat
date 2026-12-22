-- CreateEnum
CREATE TYPE "LedgerAccount" AS ENUM ('GATEWAY', 'DONATION_POOL', 'ALLOCATED', 'PAID_OUT', 'REFUNDED');

-- DropForeignKey
ALTER TABLE "Payout" DROP CONSTRAINT "Payout_bankAccountId_fkey";

-- DropForeignKey
ALTER TABLE "Payout" DROP CONSTRAINT "Payout_instalmentId_fkey";

-- DropIndex
DROP INDEX "Payout_applicationId_installmentNo_key";

-- AlterTable
ALTER TABLE "Application" ADD COLUMN     "version" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Donation" ADD COLUMN     "razorpayOrderId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "LedgerEntry" DROP COLUMN "account",
ADD COLUMN     "account" "LedgerAccount" NOT NULL;

-- AlterTable
ALTER TABLE "Payout" DROP COLUMN "installmentNo",
ADD COLUMN     "idempotencyKey" TEXT NOT NULL,
ADD COLUMN     "providerPayoutId" TEXT,
ALTER COLUMN "instalmentId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Donation_razorpayOrderId_key" ON "Donation"("razorpayOrderId");

-- CreateIndex
CREATE UNIQUE INDEX "InstituteBankAccount_id_instituteId_key" ON "InstituteBankAccount"("id", "instituteId");

-- CreateIndex
CREATE INDEX "LedgerEntry_account_idx" ON "LedgerEntry"("account");

-- CreateIndex
CREATE INDEX "LedgerEntry_donationId_idx" ON "LedgerEntry"("donationId");

-- CreateIndex
CREATE INDEX "LedgerEntry_allocationId_idx" ON "LedgerEntry"("allocationId");

-- CreateIndex
CREATE INDEX "LedgerEntry_payoutId_idx" ON "LedgerEntry"("payoutId");

-- CreateIndex
CREATE UNIQUE INDEX "Payout_idempotencyKey_key" ON "Payout"("idempotencyKey");

-- CreateIndex
CREATE UNIQUE INDEX "Payout_providerPayoutId_key" ON "Payout"("providerPayoutId");

-- CreateIndex
CREATE UNIQUE INDEX "Payout_applicationId_instalmentId_key" ON "Payout"("applicationId", "instalmentId");

-- AddForeignKey
ALTER TABLE "Payout" ADD CONSTRAINT "Payout_bankAccountId_instituteId_fkey" FOREIGN KEY ("bankAccountId", "instituteId") REFERENCES "InstituteBankAccount"("id", "instituteId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payout" ADD CONSTRAINT "Payout_instalmentId_fkey" FOREIGN KEY ("instalmentId") REFERENCES "Instalment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- =====================================================================
-- Hand-written: CHECK constraints and ledger triggers.
-- Prisma cannot express these and ignores them in later diffs.
-- =====================================================================

-- Money is always a positive number of paise
ALTER TABLE "Donation"         ADD CONSTRAINT "Donation_amount_pos"         CHECK ("amount" > 0);
ALTER TABLE "Allocation"       ADD CONSTRAINT "Allocation_amount_pos"       CHECK ("amount" > 0);
ALTER TABLE "Payout"           ADD CONSTRAINT "Payout_amount_pos"           CHECK ("amount" > 0);
ALTER TABLE "Package"          ADD CONSTRAINT "Package_amount_pos"          CHECK ("amount" > 0);
ALTER TABLE "FeeComponent"     ADD CONSTRAINT "FeeComponent_amount_pos"     CHECK ("amount" > 0);
ALTER TABLE "Instalment"       ADD CONSTRAINT "Instalment_amount_pos"       CHECK ("amount" > 0);
ALTER TABLE "InstituteRequest" ADD CONSTRAINT "InstituteRequest_fee_pos"    CHECK ("courseFee" > 0);
ALTER TABLE "LedgerEntry"      ADD CONSTRAINT "LedgerEntry_amount_nonzero"  CHECK ("amount" <> 0);

-- Never negative
ALTER TABLE "Batch"         ADD CONSTRAINT "Batch_fee_nonneg"           CHECK ("fee" >= 0);
ALTER TABLE "Batch"         ADD CONSTRAINT "Batch_seats_nonneg"         CHECK ("seats" >= 0);
ALTER TABLE "Application"   ADD CONSTRAINT "Application_funded_nonneg"  CHECK ("fundedAmount" >= 0);
ALTER TABLE "Application"   ADD CONSTRAINT "Application_need_nonneg"    CHECK ("verifiedNeed" IS NULL OR "verifiedNeed" >= 0);
ALTER TABLE "Application"   ADD CONSTRAINT "Application_dropYears_nonneg" CHECK ("dropYears" >= 0);
ALTER TABLE "Document"      ADD CONSTRAINT "Document_income_nonneg"     CHECK ("annualIncome" IS NULL OR "annualIncome" >= 0);
ALTER TABLE "ProgressEntry" ADD CONSTRAINT "ProgressEntry_tests_nonneg" CHECK ("testsTaken" >= 0);

-- Ranges
ALTER TABLE "Application"      ADD CONSTRAINT "Application_step_range"        CHECK ("currentStep" BETWEEN 1 AND 7);
ALTER TABLE "InstituteRequest" ADD CONSTRAINT "InstituteRequest_inst_range"   CHECK ("instalments" BETWEEN 1 AND 4);
ALTER TABLE "EligibilityCheck" ADD CONSTRAINT "EligibilityCheck_pct_range"    CHECK ("class10Pct" BETWEEN 0 AND 100);
ALTER TABLE "Education"        ADD CONSTRAINT "Education_pct10_range"         CHECK ("class10Pct" IS NULL OR "class10Pct" BETWEEN 0 AND 100);
ALTER TABLE "Education"        ADD CONSTRAINT "Education_pct12_range"         CHECK ("class12Pct" IS NULL OR "class12Pct" BETWEEN 0 AND 100);
ALTER TABLE "Education"        ADD CONSTRAINT "Education_cgpa_range"          CHECK ("class10Cgpa" IS NULL OR "class10Cgpa" BETWEEN 0 AND 10);
ALTER TABLE "ProgressEntry"    ADD CONSTRAINT "ProgressEntry_att_range"       CHECK ("attendancePct" BETWEEN 0 AND 100);
ALTER TABLE "ProgressEntry"    ADD CONSTRAINT "ProgressEntry_score_range"     CHECK ("avgScorePct" BETWEEN 0 AND 100);
ALTER TABLE "EligibilitySetting" ADD CONSTRAINT "EligibilitySetting_pct_range"   CHECK ("minClass10Pct" BETWEEN 0 AND 100);
ALTER TABLE "EligibilitySetting" ADD CONSTRAINT "EligibilitySetting_income_pos"  CHECK ("maxFamilyIncome" > 0);
ALTER TABLE "EligibilitySetting" ADD CONSTRAINT "EligibilitySetting_drop_nonneg" CHECK ("maxDropYears" >= 0);

-- Row shape
ALTER TABLE "FeeComponent" ADD CONSTRAINT "FeeComponent_kind_shape" CHECK (
  ("kind" = 'COST'      AND "component" IS NOT NULL AND "deductionType" IS NULL) OR
  ("kind" = 'DEDUCTION' AND "component" IS NULL     AND "deductionType" IS NOT NULL)
);
ALTER TABLE "Consent" ADD CONSTRAINT "Consent_shared_phone_shape" CHECK (
  "method" <> 'SHARED_PHONE_DECLARATION' OR
  ("type" = 'GUARDIAN_SHARED_PHONE' AND "guardianTypedName" IS NOT NULL AND "declarationAcceptedAt" IS NOT NULL)
);
ALTER TABLE "Consent" ADD CONSTRAINT "Consent_paper_form_shape" CHECK (
  "method" <> 'PAPER_FORM' OR "formDocumentId" IS NOT NULL
);
ALTER TABLE "Document" ADD CONSTRAINT "Document_one_owner" CHECK (
  num_nonnulls("applicationId", "instituteId") = 1
);

-- Ledger: every txnId must sum to zero, checked at COMMIT
CREATE FUNCTION ledger_txn_balanced() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE total BIGINT;
BEGIN
  SELECT COALESCE(SUM("amount"), 0) INTO total FROM "LedgerEntry" WHERE "txnId" = NEW."txnId";
  IF total <> 0 THEN
    RAISE EXCEPTION 'Ledger txn % does not balance (sum = %)', NEW."txnId", total
      USING ERRCODE = 'check_violation';
  END IF;
  RETURN NULL;
END $$;

CREATE CONSTRAINT TRIGGER "LedgerEntry_balanced"
  AFTER INSERT ON "LedgerEntry"
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW EXECUTE FUNCTION ledger_txn_balanced();

-- Ledger: append-only (corrections are new reversing entries)
CREATE FUNCTION ledger_append_only() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'LedgerEntry is append-only; post a reversing entry instead'
    USING ERRCODE = 'insufficient_privilege';
END $$;

CREATE TRIGGER "LedgerEntry_no_update_delete"
  BEFORE UPDATE OR DELETE ON "LedgerEntry"
  FOR EACH ROW EXECUTE FUNCTION ledger_append_only();

ALTER TYPE "representation_type" ADD VALUE 'OBSERVER';--> statement-breakpoint
ALTER TABLE "committee" ADD COLUMN "observers_vote_on_procedure" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "voting_session" ADD COLUMN "substantive" boolean DEFAULT true NOT NULL;
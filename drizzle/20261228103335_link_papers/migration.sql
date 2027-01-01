CREATE TABLE "dismissed_delegator_paper" (
	"delegator_paper_id" text PRIMARY KEY,
	"conference_id" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "dismissed_delegator_paper" ADD CONSTRAINT "dismissed_delegator_paper_conference_id_conference_id_fkey" FOREIGN KEY ("conference_id") REFERENCES "conference"("id") ON DELETE CASCADE;
--> statement-breakpoint
-- hand-written: drafts taken over from DELEGATOR came without sponsor and editors, so their delegation could not open them
INSERT INTO "paper_sponsor" ("id", "paper_id", "committee_member_id")
SELECT gen_random_uuid()::text, "id", "creator_committee_member_id" FROM "resolution_paper"
WHERE "delegator_paper_id" IS NOT NULL
ON CONFLICT DO NOTHING;--> statement-breakpoint
INSERT INTO "paper_editor" ("id", "paper_id", "conference_user_id")
SELECT gen_random_uuid()::text, p."id", u."id" FROM "resolution_paper" p
JOIN "conference_user" u ON u."committee_member_id" = p."creator_committee_member_id"
WHERE p."delegator_paper_id" IS NOT NULL
ON CONFLICT DO NOTHING;

CREATE TYPE "display_device_locale" AS ENUM('en', 'de', 'pt');--> statement-breakpoint
CREATE TYPE "display_device_view" AS ENUM('COMMITTEE_GRID', 'MISSION_CONTROL');--> statement-breakpoint
CREATE TABLE "display_device" (
	"id" text PRIMARY KEY,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now(),
	"name" text,
	"revoked" boolean DEFAULT false NOT NULL,
	"conference_id" text,
	"committee_id" text,
	"last_seen_at" timestamp,
	"locale" "display_device_locale",
	"timezone" text,
	"view" "display_device_view" DEFAULT 'COMMITTEE_GRID'::"display_device_view" NOT NULL,
	"mission_control_tiles" jsonb,
	"provisioned_by_user_id" text,
	"secret_hash" text,
	"retired_secret_hashes" jsonb DEFAULT '[]' NOT NULL
);
--> statement-breakpoint
ALTER TABLE "display_device" ADD CONSTRAINT "display_device_conference_id_conference_id_fkey" FOREIGN KEY ("conference_id") REFERENCES "conference"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "display_device" ADD CONSTRAINT "display_device_committee_id_committee_id_fkey" FOREIGN KEY ("committee_id") REFERENCES "committee"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "display_device" ADD CONSTRAINT "display_device_provisioned_by_user_id_user_id_fkey" FOREIGN KEY ("provisioned_by_user_id") REFERENCES "user"("id") ON DELETE SET NULL;
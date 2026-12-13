CREATE TABLE "observer_conversion" (
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now(),
	"id" text PRIMARY KEY,
	"conference_id" text NOT NULL,
	"alpha2_code" text NOT NULL,
	"alpha3_code" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "observer_seat" (
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now(),
	"id" text PRIMARY KEY,
	"conversion_id" text NOT NULL,
	"committee_id" text
);
--> statement-breakpoint
ALTER TABLE "observer_conversion" ADD CONSTRAINT "observer_conversion_id_representation_id_fkey" FOREIGN KEY ("id") REFERENCES "representation"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "observer_conversion" ADD CONSTRAINT "observer_conversion_conference_id_conference_id_fkey" FOREIGN KEY ("conference_id") REFERENCES "conference"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "observer_seat" ADD CONSTRAINT "observer_seat_id_conference_user_id_fkey" FOREIGN KEY ("id") REFERENCES "conference_user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "observer_seat" ADD CONSTRAINT "observer_seat_conversion_id_observer_conversion_id_fkey" FOREIGN KEY ("conversion_id") REFERENCES "observer_conversion"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "observer_seat" ADD CONSTRAINT "observer_seat_committee_id_committee_id_fkey" FOREIGN KEY ("committee_id") REFERENCES "committee"("id") ON DELETE SET NULL;
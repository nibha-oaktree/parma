CREATE TABLE `inquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`interest` text NOT NULL,
	`details` text NOT NULL,
	`status` text DEFAULT 'saved' NOT NULL,
	`consent_at` integer NOT NULL,
	`privacy_version` text DEFAULT '2026-10-23' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `inquiry_rate_limits` (
	`key` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL,
	`expires_at` integer NOT NULL
);

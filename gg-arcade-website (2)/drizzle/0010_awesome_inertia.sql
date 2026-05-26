CREATE TABLE `quick_reply_templates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`label` varchar(100) NOT NULL,
	`message` text NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `quick_reply_templates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `share_analytics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`postSlug` varchar(255) NOT NULL,
	`platform` enum('twitter','facebook','linkedin','reddit','native') NOT NULL,
	`referrer` varchar(500),
	`userAgent` varchar(500),
	`clickedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `share_analytics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `chat_sessions` MODIFY COLUMN `status` enum('active','handed_off','owner_active','closed') NOT NULL DEFAULT 'active';--> statement-breakpoint
ALTER TABLE `chat_sessions` ADD `ownerNotes` text;--> statement-breakpoint
ALTER TABLE `chat_sessions` ADD `tags` text;--> statement-breakpoint
ALTER TABLE `chat_sessions` ADD `closedAt` timestamp;--> statement-breakpoint
ALTER TABLE `chat_sessions` DROP COLUMN `updatedAt`;
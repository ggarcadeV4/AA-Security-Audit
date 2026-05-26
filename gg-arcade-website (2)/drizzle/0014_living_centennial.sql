CREATE TABLE `lead_activities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`email` varchar(320) NOT NULL,
	`actionType` enum('guide_download','account_creation','quote_request','contact_form','cabinet_config','cart_addition','newsletter_signup') NOT NULL,
	`pointsAwarded` int NOT NULL,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lead_activities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lead_scores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`email` varchar(320) NOT NULL,
	`name` varchar(255),
	`totalScore` int NOT NULL DEFAULT 0,
	`tier` enum('hot','warm','cold') NOT NULL DEFAULT 'cold',
	`lastActivityAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lead_scores_id` PRIMARY KEY(`id`),
	CONSTRAINT `lead_scores_userId_unique` UNIQUE(`userId`)
);

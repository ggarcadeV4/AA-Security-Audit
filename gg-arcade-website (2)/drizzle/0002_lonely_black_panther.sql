CREATE TABLE `order_progress_photos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`progressUpdateId` int,
	`photoUrl` varchar(500) NOT NULL,
	`caption` text,
	`uploadedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `order_progress_photos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `order_progress_updates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`status` enum('order_confirmed','design_approved','parts_ordered','assembly_started','artwork_applied','testing','quality_check','ready_to_ship','shipped','delivered') NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`estimatedCompletionDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `order_progress_updates_id` PRIMARY KEY(`id`)
);

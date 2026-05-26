CREATE TABLE `guide_downloads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`name` varchar(255),
	`downloadedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `guide_downloads_id` PRIMARY KEY(`id`)
);

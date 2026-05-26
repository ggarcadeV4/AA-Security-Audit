CREATE TABLE `quote_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(50),
	`cabinetType` enum('2-player','4-player','unsure'),
	`message` text NOT NULL,
	`budget` varchar(100),
	`timeline` varchar(100),
	`status` enum('new','contacted','quoted','converted','declined') NOT NULL DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quote_requests_id` PRIMARY KEY(`id`)
);

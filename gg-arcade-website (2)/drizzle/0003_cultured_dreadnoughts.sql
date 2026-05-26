ALTER TABLE `orders` ADD `shippingCost` decimal(10,2) DEFAULT '0.00' NOT NULL;--> statement-breakpoint
ALTER TABLE `orders` ADD `shippingAddress` varchar(500);--> statement-breakpoint
ALTER TABLE `orders` ADD `shippingCity` varchar(255);--> statement-breakpoint
ALTER TABLE `orders` ADD `shippingState` varchar(2);--> statement-breakpoint
ALTER TABLE `orders` ADD `shippingZipCode` varchar(10);--> statement-breakpoint
ALTER TABLE `orders` ADD `shippingDistance` int;
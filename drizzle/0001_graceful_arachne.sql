CREATE TABLE `reservations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`stayId` int NOT NULL,
	`checkIn` timestamp NOT NULL,
	`checkOut` timestamp NOT NULL,
	`guestCount` int NOT NULL,
	`totalAmount` decimal(10,2) NOT NULL,
	`status` enum('confirmed','pending','cancelled') NOT NULL DEFAULT 'confirmed',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `reservations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `savedStays` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`stayId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `savedStays_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `stays` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(160) NOT NULL,
	`name` varchar(180) NOT NULL,
	`location` varchar(180) NOT NULL,
	`country` varchar(120) NOT NULL,
	`description` text NOT NULL,
	`imageUrl` text NOT NULL,
	`gallery` json NOT NULL,
	`amenities` json NOT NULL,
	`category` varchar(100) NOT NULL,
	`hostName` varchar(120) NOT NULL,
	`hostInitials` varchar(8) NOT NULL,
	`pricePerNight` decimal(10,2) NOT NULL,
	`rating` decimal(3,2) NOT NULL DEFAULT '0',
	`reviewCount` int NOT NULL DEFAULT 0,
	`guests` int NOT NULL,
	`bedrooms` int NOT NULL,
	`beds` int NOT NULL,
	`isFeatured` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `stays_id` PRIMARY KEY(`id`),
	CONSTRAINT `stays_slug_unique` UNIQUE(`slug`)
);

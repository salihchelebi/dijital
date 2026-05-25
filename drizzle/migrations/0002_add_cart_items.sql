CREATE TABLE IF NOT EXISTS `cartItems` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `productKey` varchar(128) NOT NULL,
  `productName` varchar(255) NOT NULL,
  `productImage` text,
  `productPrice` decimal(10,2) NOT NULL,
  `quantity` int NOT NULL DEFAULT 1,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `cartItems_id` PRIMARY KEY(`id`)
);

ALTER TABLE `users` ADD `line_id` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_line_id_unique` UNIQUE(`line_id`);
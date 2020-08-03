-- Create table user --

CREATE TABLE `delivery-food`.`users`
( 
    `id` INT NOT NULL AUTO_INCREMENT, 
    `name` VARCHAR(100) NULL,
    `surname` VARCHAR(100) NULL,
    `email` VARCHAR (150) NOT NULL,
    `password` VARCHAR (150) NOT NULL,
    `token` VARCHAR (150) NOT NULL,
    `last_payment` VARCHAR(25) NULL,
    `is_admin` TINYINT NOT NULL,
    `created_at` VARCHAR(25) NOT NULL,
    `updated_at` VARCHAR(25) NOT NULL,

    PRIMARY KEY (`id`),
    UNIQUE (`email`), 
    UNIQUE(`token`)
) ENGINE = InnoDB;

-- category --

CREATE TABLE `delivery-food`.`categories`
( 
    `id` INT NOT NULL AUTO_INCREMENT, 
    `token` VARCHAR (150) NOT NULL,
    `name` VARCHAR(100) NULL,
    `created_at` VARCHAR(25) NOT NULL,

    PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- Products tables -- 
CREATE TABLE `delivery-food`.`products`
( 
    `id` INT NOT NULL AUTO_INCREMENT, 
    `token` VARCHAR (150) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `description` VARCHAR(200) NOT NULL,
    `price` FLOAT NOT NULL,
    `category` VARCHAR(200) NOT NULL,
    `cons` TINYINT NOT NULL,
    `aggiunte` TEXT NOT NULL,
    `created_at` VARCHAR(25) NOT NULL,
    `updated_at` VARCHAR(25) NOT NULL,

    PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- Orders tables -- 
CREATE TABLE `delivery-food`.`orders`
( 
    `id` INT NOT NULL AUTO_INCREMENT, 
    `token` VARCHAR (150) NOT NULL,
    `products` TEXT NOT NULL,
    `method` VARCHAR(100) NOT NULL,
    `tot` FLOAT NOT NULL,
    `tavolo` VARCHAR(50) NOT NULL,
    `status` TINYINT NOT NULL,
    `created_at` VARCHAR(25) NOT NULL,

    PRIMARY KEY (`id`)
) ENGINE = InnoDB;

-- Notes tables -- 
CREATE TABLE `delivery-food`.`notes`
( 
    `id` INT NOT NULL AUTO_INCREMENT, 
    `token` VARCHAR (150) NOT NULL,
    `name` VARCHAR(250) NOT NULL,
    `created_at` VARCHAR(25) NOT NULL,

    PRIMARY KEY (`id`)
) ENGINE = InnoDB;


-- Informations tables -- 
CREATE TABLE `delivery-food`.`informations`
( 
    `id` INT NOT NULL AUTO_INCREMENT, 
    `token` VARCHAR (150) NOT NULL,
    `statusBar` TINYINT NOT NULL,
    `statusOrder` TINYINT NOT NULL,
    `statusRistorante` TINYINT NOT NULL,

    PRIMARY KEY (`id`)
) ENGINE = InnoDB;

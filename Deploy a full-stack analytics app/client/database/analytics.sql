CREATE DATABASE analytics_db;

USE analytics_db;

CREATE TABLE users(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(100)
);

CREATE TABLE sales(
 id INT AUTO_INCREMENT PRIMARY KEY,
 product_name VARCHAR(100),
 amount DECIMAL(10,2)
);

INSERT INTO users(name,email)
VALUES
('Prahlad','prahlad@gmail.com'),
('Rahul','rahul@gmail.com');

INSERT INTO sales(product_name,amount)
VALUES
('Laptop',50000),
('Mobile',30000),
('Headphone',5000);
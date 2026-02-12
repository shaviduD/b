CREATE DATABASE IF NOT EXISTS bakery_pos;
USE bakery_pos;

-- Locations (Branches) Table
CREATE TABLE IF NOT EXISTS locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    phone VARCHAR(50),
    type ENUM('retail', 'wholesale', 'hybrid', 'production', 'cafe') DEFAULT 'retail',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sku VARCHAR(255) UNIQUE,
    barcode VARCHAR(255) UNIQUE,
    price DECIMAL(10, 2) NOT NULL,
    cost DECIMAL(10, 2),
    unit VARCHAR(50) DEFAULT 'pc',
    stockLevel DECIMAL(10, 2) DEFAULT 0,
    minStockLevel DECIMAL(10, 2) DEFAULT 0,
    expiryDate DATE,
    imageUrl VARCHAR(255),
    categoryId INT,
    locationId INT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (locationId) REFERENCES locations(id) ON DELETE SET NULL
);

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager', 'staff') DEFAULT 'staff',
    pin VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    emergencyContact VARCHAR(255),
    salary DECIMAL(10, 2),
    status ENUM('active', 'inactive', 'on_leave') DEFAULT 'active',
    locationId INT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (locationId) REFERENCES locations(id) ON DELETE SET NULL
);

-- Customers Table
CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(50),
    address TEXT,
    birthday DATE,
    dietaryRestrictions TEXT,
    segmentation ENUM('regular', 'vip', 'wholesale', 'new') DEFAULT 'new',
    preferences TEXT,
    notes TEXT,
    totalSpent DECIMAL(10, 2) DEFAULT 0,
    lastPurchaseDate DATETIME,
    businessTaxId VARCHAR(100), -- For Wholesale
    creditLimit DECIMAL(10, 2) DEFAULT 0, -- For Wholesale
    currentBalance DECIMAL(10, 2) DEFAULT 0, -- For Wholesale
    pricingTier ENUM('retail', 'wholesale_l1', 'wholesale_l2') DEFAULT 'retail',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    totalAmount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
    paymentMethod VARCHAR(50),
    orderType ENUM('retail', 'wholesale', 'custom') DEFAULT 'retail',
    depositAmount DECIMAL(10, 2) DEFAULT 0, -- For Custom
    approvalStatus ENUM('none', 'pending', 'approved') DEFAULT 'none', 
    userId INT,
    customerId INT,
    locationId INT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (customerId) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (locationId) REFERENCES locations(id) ON DELETE SET NULL
);

-- OrderItems Table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    orderId INT,
    productId INT,
    quantity DECIMAL(10, 2) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (productId) REFERENCES products(id) ON DELETE SET NULL
);

-- Attendance Table
CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    clockIn DATETIME NOT NULL,
    clockOut DATETIME,
    breakStart DATETIME,
    breakEnd DATETIME,
    totalHours DECIMAL(5, 2) DEFAULT 0,
    status ENUM('present', 'absent', 'late', 'on_break') DEFAULT 'present',
    notes TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Shifts Table
CREATE TABLE IF NOT EXISTS shifts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    startTime DATETIME NOT NULL,
    endTime DATETIME NOT NULL,
    role VARCHAR(255),
    status ENUM('scheduled', 'cancelled', 'completed') DEFAULT 'scheduled',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Recipes Table
CREATE TABLE IF NOT EXISTS recipes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    productId INT,
    instructions TEXT NOT NULL,
    prepTime INT DEFAULT 0,
    cookTime INT DEFAULT 0,
    yieldAmount DECIMAL(10, 2),
    yieldUnit VARCHAR(50),
    version INT DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE
);

-- Production Orders Table
CREATE TABLE IF NOT EXISTS production_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    productId INT,
    batchNumber VARCHAR(255) UNIQUE,
    targetQuantity DECIMAL(10, 2) NOT NULL,
    actualQuantity DECIMAL(10, 2),
    startTime DATETIME,
    endTime DATETIME,
    status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    assignedTo INT,
    qualityGrade VARCHAR(255),
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (productId) REFERENCES products(id) ON DELETE SET NULL,
    FOREIGN KEY (assignedTo) REFERENCES users(id) ON DELETE SET NULL
);

-- Insert Default Admin User (Password: 'admin123', PIN: '1234')
-- Note: In a real app, these would be hashed. For this script, we'll use placeholder strings.
-- You should run the application and use the registration/login logic to create proper hashed users.
INSERT INTO users (name, email, password, role, pin) 
VALUES ('System Admin', 'admin@bakery.com', '$2a$10$7c2d12...hashed_pwd...', 'admin', '$2a$10$7c2d12...hashed_pin...')
ON DUPLICATE KEY UPDATE id=id;

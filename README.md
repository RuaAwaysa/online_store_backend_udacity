# Online Store Backend API

A comprehensive RESTful API for an online store built with Node.js, Express, TypeScript, and PostgreSQL. This project provides a complete backend solution for managing users, products, and orders with secure authentication using JWT tokens.

**GitHub Repository:** [https://github.com/RuaAwaysa/online_store_backend_udacity](https://github.com/RuaAwaysa/online_store_backend_udacity)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Running Tests](#running-tests)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)

---

## 🎯 Project Overview

This is a full-featured backend API for an online store that enables:

- **User Management**: User registration, authentication, and profile management
- **Product Management**: CRUD operations for products with category support
- **Order Management**: Complete order processing with product associations
- **Security**: JWT-based authentication and bcrypt password encryption
- **Testing**: Comprehensive test suite covering all endpoints and database operations

The API follows RESTful principles and uses TypeScript for type safety, PostgreSQL for data persistence, and includes database migrations for schema management.

---

##  Features

### Authentication & Security
-  JWT token-based authentication
-  Password encryption using bcrypt with salt and pepper
-  Protected routes requiring authentication
-  Secure environment variable management

### User Management
-  User registration with password hashing
-  User authentication with JWT token generation
-  Get user information (protected routes)
-  List all users (admin functionality)

### Product Management
-  List all products (public endpoint)
-  Get product details by ID
-  Create new products (authenticated)
-  Update existing products (authenticated)
-  Delete products (authenticated)

### Order Management
-  Create orders for users
-  List all orders (authenticated)
-  Get order details by ID
-  Get orders by user ID
-  Add products to orders with quantities
-  View all products in an order

### Database & Migrations
-  Database migrations for schema management
-  Separate databases for development and testing
-  Foreign key relationships with cascade delete
-  Automatic sequence reset for clean testing

### Testing
-  Comprehensive test suite using Jasmine
-  Unit tests for all database models
-  Integration tests for all API endpoints
-  Automatic test database cleanup

---

## 🛠 Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Testing**: Jasmine, Supertest
- **Database Migrations**: db-migrate
- **Environment Variables**: dotenv
- **CORS**: Enabled for cross-origin requests

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** (comes with Node.js)

---

##  Installation

### 1. Clone the Repository

```bash
git clone https://github.com/RuaAwaysa/online_store_backend_udacity.git
cd online_store_backend_udacity
```

### 2. Install Dependencies

```bash
npm install
```

or

```bash
yarn install
```

This will install all required packages listed in `package.json`.

---

##  Database Setup

### Step 1: Create PostgreSQL Databases

You need to create two databases: one for development and one for testing.

**Using psql command line:**
```bash
# Connect to PostgreSQL
psql -U postgres

# Create databases
CREATE DATABASE store_dev;
CREATE DATABASE store_test;

# Exit psql
\q
```

**Using createdb command:**
```bash
# Create development database
createdb -U postgres store_dev

# Create test database
createdb -U postgres store_test
```

**On Windows PowerShell:**
```powershell
$env:PGPASSWORD="your_password"; createdb -U postgres store_dev
$env:PGPASSWORD="your_password"; createdb -U postgres store_test
```

### Step 2: Configure Database Connection

Create a `.env` file in the root directory with the following variables:

```env
ENV=dev
POSTGRES_HOST=localhost
POSTGRES_DB=store_dev
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_postgres_password
POSTGRES_TEST_DB=store_test
POSTGRES_PORT=5432
JWT_SECRET=your-secret-key-here-change-in-production
BCRYPT_PASSWORD=your-secret-pepper
SALT_ROUNDS=10
```

**Important Notes:**
- Replace `your_postgres_password` with your actual PostgreSQL password
- Replace `your-secret-key-here-change-in-production` with a strong secret key for JWT
- The `.env` file is already included in `.gitignore` for security
- For project submission, environment variables are documented in this README

### Step 3: Run Database Migrations

Migrations will create all necessary tables in the database:

```bash
npm run migrate
```

This command will:
1. Run migrations on the test database (`store_test`)
2. Run migrations on the development database (`store_dev`)

**Expected Output:**
```
[INFO] Processed migration 20251202190730-users-table
[INFO] Processed migration 20251202190742-products-table
[INFO] Processed migration 20251202190745-orders-table
[INFO] Processed migration 20251202190749-order-products-table
[INFO] Done
```

---

## Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

The server will start and automatically reload when you make changes to the code.

### Production Mode

```bash
# Build TypeScript to JavaScript
npm run build

# Start the server
npm start
```

### Server Information

- **Backend API**: `http://localhost:3000`
- **PostgreSQL Database**: `localhost:5432`

You can test the API by visiting `http://localhost:3000` in your browser or using a tool like Postman.

---

## Running Tests

The project includes comprehensive tests for both models and API endpoints.

### Run All Tests

```bash
npm test
```

This command will:
1. Compile TypeScript to JavaScript
2. Run migrations on the test database
3. Execute all test suites (models and handlers)
4. Clean up by dropping the test database

**Expected Output:**
```
Started
.................................................

49 specs, 0 failures
Finished in X.XXX seconds
```

### Test Coverage

- **Model Tests**: All database operations (CRUD) for Users, Products, and Orders
-  **Handler Tests**: All API endpoints with authentication validation
-  **Integration Tests**: Full request/response cycle testing

---

## API Endpoints

For detailed API documentation, see [REQUIREMENTS.md](./REQUIREMENTS.md)

### Users Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/users` | No | Create a new user (returns JWT token) |
| POST | `/users/authenticate` | No | Authenticate user (returns JWT token) |
| GET | `/users` | Yes | Get all users |
| GET | `/users/:id` | Yes | Get user by ID |

### Products Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/products` | No | Get all products |
| GET | `/products/:id` | No | Get product by ID |
| POST | `/products` | Yes | Create a new product |
| PUT | `/products/:id` | Yes | Update a product |
| DELETE | `/products/:id` | Yes | Delete a product |

### Orders Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/orders` | Yes | Get all orders |
| GET | `/orders/:id` | Yes | Get order by ID |
| POST | `/orders` | Yes | Create a new order |
| GET | `/orders/users/:user_id` | Yes | Get orders by user ID |
| POST | `/orders/:id/products` | Yes | Add product to order |
| GET | `/order-products/:order_id` | Yes | Get all products in an order |

### Authentication

Protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Project Structure

```
online_store_backend_udacity/
├── src/
│   ├── handlers/           # API route handlers
│   │   ├── users_handler.ts
│   │   ├── products_handler.ts
│   │   └── orders_handler.ts
│   ├── models/             # Database models
│   │   ├── user.ts
│   │   ├── product.ts
│   │   └── order.ts
│   ├── middleware/         # Middleware functions
│   │   └── auth.ts         # JWT authentication middleware
│   ├── test/               # Test files
│   │   ├── user_spec.ts
│   │   ├── users_handler_spec.ts
│   │   ├── product_spec.ts
│   │   ├── products_handler_spec.ts
│   │   ├── order_spec.ts
│   │   └── orders_handler_spec.ts
│   ├── database.ts         # Database connection configuration
│   └── server.ts           # Express server setup
├── migrations/             # Database migration files
│   ├── sqls/              # SQL migration scripts
│   └── *.js               # Migration configuration files
├── .env                    # Environment variables (not in git)
├── .gitignore             # Git ignore file
├── database.json          # Database migration configuration
├── jasmine.json           # Jasmine test configuration
├── package.json           # Project dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── REQUIREMENTS.md        # API requirements and database schema
└── README.md              # This file
```

---

## Environment Variables

The following environment variables are required. Create a `.env` file in the root directory:

```env
# Environment
ENV=dev

# PostgreSQL Configuration
POSTGRES_HOST=localhost
POSTGRES_DB=store_dev
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_postgres_password
POSTGRES_TEST_DB=store_test
POSTGRES_PORT=5432

# JWT Configuration
JWT_SECRET=your-secret-key-here-change-in-production

# Bcrypt Configuration
BCRYPT_PASSWORD=your-secret-pepper
SALT_ROUNDS=10
```

**Security Note:** 
- The `.env` file is included in `.gitignore` and will not be committed to the repository
- For project submission, these variables are documented here for reviewers
- In production, use strong, unique values for `JWT_SECRET` and `BCRYPT_PASSWORD`

---

##  Security Features

### Password Encryption
- Passwords are hashed using bcrypt with a configurable salt rounds
- A pepper (additional secret) is added to passwords before hashing
- Passwords are never stored in plain text

### JWT Authentication
- JWT tokens are generated upon user registration and authentication
- Tokens are validated on protected routes
- Tokens contain user ID and username

### Environment Variables
- Sensitive information is stored in `.env` file
- `.env` is excluded from version control
- Database credentials are not hardcoded

---

##  Database Schema

The database consists of four main tables:

### Users Table
- `id` (SERIAL PRIMARY KEY)
- `firstname` (VARCHAR(100) NOT NULL)
- `lastname` (VARCHAR(100) NOT NULL)
- `username` (VARCHAR(100) UNIQUE NOT NULL)
- `password` (VARCHAR(255) NOT NULL) - encrypted with bcrypt
- `created_at` (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)

### Products Table
- `id` (SERIAL PRIMARY KEY)
- `name` (VARCHAR(100) NOT NULL)
- `price` (DECIMAL(10, 2) NOT NULL)
- `category` (VARCHAR(100))
- `created_at` (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)

### Orders Table
- `id` (SERIAL PRIMARY KEY)
- `user_id` (INTEGER REFERENCES users(id) ON DELETE CASCADE)
- `status` (VARCHAR(50) NOT NULL DEFAULT 'active')
- `created_at` (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)

### Order Products Table (Junction Table)
- `id` (SERIAL PRIMARY KEY)
- `order_id` (INTEGER REFERENCES orders(id) ON DELETE CASCADE)
- `product_id` (INTEGER REFERENCES products(id) ON DELETE CASCADE)
- `quantity` (INTEGER NOT NULL DEFAULT 1)

For complete database schema details, see [REQUIREMENTS.md](./REQUIREMENTS.md)

---

##  Testing

### Test Structure

- **Model Tests**: Test all database operations (index, show, create, update, delete)
- **Handler Tests**: Test all API endpoints with proper authentication
- **Integration Tests**: Test complete request/response cycles

### Running Tests

```bash
npm test
```

Tests run on a separate test database (`store_test`) which is automatically:
- Created before tests
- Populated with migrations
- Cleaned up after each test suite
- Dropped after all tests complete

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run dev` | Start development server with nodemon |
| `npm run watch` | Start development server with auto-reload |
| `npm start` | Start production server |
| `npm test` | Run all tests |
| `npm run migrate` | Run database migrations |

---

##  License

This project is part of the Udacity Full Stack JavaScript Developer Nanodegree program.

---





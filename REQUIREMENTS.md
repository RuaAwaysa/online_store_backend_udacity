# Online Store API Requirements

## Database Schema

### Users Table
- `id` SERIAL PRIMARY KEY
- `firstname` VARCHAR(100) NOT NULL
- `lastname` VARCHAR(100) NOT NULL
- `username` VARCHAR(100) UNIQUE NOT NULL
- `password` VARCHAR(255) NOT NULL (encrypted with bcrypt)
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### Products Table
- `id` SERIAL PRIMARY KEY
- `name` VARCHAR(100) NOT NULL
- `price` DECIMAL(10, 2) NOT NULL
- `category` VARCHAR(100)
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### Orders Table
- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER REFERENCES users(id) ON DELETE CASCADE
- `status` VARCHAR(50) NOT NULL DEFAULT 'active' (active, complete)
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### Order Products Table (Junction Table)
- `id` SERIAL PRIMARY KEY
- `order_id` INTEGER REFERENCES orders(id) ON DELETE CASCADE
- `product_id` INTEGER REFERENCES products(id) ON DELETE CASCADE
- `quantity` INTEGER NOT NULL DEFAULT 1

## API Routes

### Users
- `POST /users` [POST] - Create a new user (returns JWT token)
- `GET /users/:id` [GET] - Get user by id (requires authentication)
- `GET /users` [GET] - Get all users (requires authentication)
- `POST /users/authenticate` [POST] - Authenticate user (returns JWT token)

### Products
- `GET /products` [GET] - Get all products
- `GET /products/:id` [GET] - Get product by id
- `POST /products` [POST] - Create a new product (requires authentication)
- `PUT /products/:id` [PUT] - Update a product (requires authentication)
- `DELETE /products/:id` [DELETE] - Delete a product (requires authentication)

### Orders
- `GET /orders` [GET] - Get all orders (requires authentication)
- `GET /orders/:id` [GET] - Get order by id (requires authentication)
- `POST /orders` [POST] - Create a new order (requires authentication)
- `GET /orders/users/:user_id` [GET] - Get orders by user id (requires authentication)
- `POST /orders/:id/products` [POST] - Add product to order (requires authentication)

### Order Products
- `GET /order-products/:order_id` [GET] - Get all products in an order (requires authentication)


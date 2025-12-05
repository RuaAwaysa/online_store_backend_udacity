# Online Store API

A RESTful API for an online store built with Node.js, Express, TypeScript, and PostgreSQL.

## 📖 Quick Start Guide

**For detailed step-by-step instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

## Setup Instructions

### Prerequisites

**Option 1: Without Docker**
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

**Option 2: With Docker (Recommended)**
- Docker Desktop
- Node.js (v14 or higher) - for running API locally
- npm or yarn

### Installation

1. Clone the repository and navigate to the project directory:
```bash
cd session_3_10
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
Create a `.env` file in the root directory with the following variables:
```
ENV=dev
POSTGRES_HOST=localhost
POSTGRES_DB=store_dev
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password123
POSTGRES_TEST_DB=store_test
POSTGRES_PORT=5432
JWT_SECRET=your-secret-key-here-change-in-production
BCRYPT_PASSWORD=your-secret-pepper
SALT_ROUNDS=10
```

**Note:** The `.env` file is included in `.gitignore` for security. For project submission, you can add these environment variables to the README.md file as shown above.

4. Set up Database:

**Option A: Using Docker (Recommended)**
```bash
# Start PostgreSQL in Docker
docker-compose up -d postgres

# Create databases
docker exec -it store_postgres psql -U postgres -c "CREATE DATABASE store_dev;"
docker exec -it store_postgres psql -U postgres -c "CREATE DATABASE store_test;"
```

**Option B: Local PostgreSQL**
```bash
# Create development database
createdb store_dev

# Create test database
createdb store_test
```

5. Run migrations:
```bash
npm run migrate
# or
yarn migrate
```

### Running the Application

#### Development Mode
```bash
npm run watch
# or
yarn watch
```

The server will start on `http://localhost:3000`

#### Production Mode
```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Running Tests

```bash
npm test
# or
yarn test
```

## Ports

- **Backend API**: `http://localhost:3000`
- **PostgreSQL Database**: `localhost:5432`

## API Endpoints

See `REQUIREMENTS.md` for detailed API route documentation.

## Database Connection

The application connects to PostgreSQL using the connection details specified in the `.env` file. The database configuration supports both development and test environments.

## 🐳 Using Docker

This project includes Docker support for easier setup. See:
- **[DOCKER_GUIDE.md](./DOCKER_GUIDE.md)** - Complete Docker explanation
- **[DOCKER_QUICK_START.md](./DOCKER_QUICK_START.md)** - Quick start guide

**Quick Docker Setup:**
```bash
# Start PostgreSQL only
docker-compose up -d postgres

# Stop PostgreSQL
docker-compose down
```

## Project Structure

```
src/
├── handlers/        # API route handlers
├── models/         # Database models
├── test/           # Test files
├── database.ts     # Database connection
└── server.ts       # Express server setup

migrations/         # Database migration files
```


# Finance Backend API

Welcome to the Finance Backend! This robust Express.js backend system manages users, authentication, financial records, and provides analytical dashboards with strict role-based access control.

## Overview

This project is built using:
- **Express.js** with TypeScript
- **Prisma** ORM and **PostgreSQL**
- **Zod** for schema validation
- **JWT** (JSON Web Tokens) for strong authentication

### User Roles
- **ADMIN**: Complete system access.
- **ANALYST**: Can view records and dashboard trends.
- **VIEWER**: Can read non-sensitive records.

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- PostgreSQL Database

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` file according to your database variables. Ensure that `DATABASE_URL` and `JWT_SECRET` are correctly configured.
3. Migrate the database:
   ```bash
   npx prisma migrate dev
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## API Documentation

All API endpoints should be prefixed with `/api`. Common responses use a standardized JSON wrapper:
```json
{
  "statusCode": 200,
  "message": "Operation successful",
  "data": { ... },
  "success": true
}
```

### 1. Authentication

Handles user registration and secure login.

#### `POST /api/auth/register`
Register a new user in the system.

**Request Body:**
- `username` (string, min 2 chars): Required
- `email` (string, valid email format): Required
- `password` (string, min 6 chars): Required
- `role` (string): Optional, default 'VIEWER'. Enum: `VIEWER`, `ANALYST`, `ADMIN`

**Responses:**
- `201 Created`: User successfully registered. Returns user details.
- `400 Bad Request`: Validation failure (e.g., short password, malformed email).
- `409 Conflict`: Email already exists.

#### `POST /api/auth/login`
Authenticate existing users to receive a JWT session token.

**Request Body:**
- `email` (string, valid email format): Required
- `password` (string, min: 6 chars): Required

**Responses:**
- `200 OK`: Successful authentication. Returns user data and JWT token.
- `401 Unauthorized`: Wrong password or non-existent email in the system.
- `400 Bad Request`: Validation failure.

---

### 2. User Management
*All routes require an Authorization Bearer token header.*

#### `GET /api/users/`
Fetch a list of all system users.
- **Access**: ADMIN only
- **Responses**: `200 OK` (list of users), `403 Forbidden` (VIEWER/ANALYST access attempt), `401 Unauthorized` (no token).

#### `GET /api/users/:id`
Fetch a specific user by ID.
- **Access**: ADMIN only
- **Responses**: `200 OK` (user data), `404 Not Found` (invalid ID).

#### `PATCH /api/users/:id/status`
Update a user's operational status.
- **Access**: ADMIN only
- **Request Body**: `status` (string, Enum: `ACTIVE`, `INACTIVE`)
- **Responses**: `200 OK` (status updated).

#### `PATCH /api/users/:id/role`
Update a user's system role.
- **Access**: ADMIN only
- **Request Body**: `role` (string, Enum: `VIEWER`, `ANALYST`, `ADMIN`)
- **Responses**: `200 OK` (role updated).

---

### 3. Financial Records Management
*All routes require an Authorization Bearer token header.*

#### `POST /api/records/`
Create a new financial record.
- **Access**: ADMIN only
- **Request Body**:
  - `amount` (number, positive): Required
  - `type` (string, Enum: `INCOME`, `EXPENSE`): Required
  - `category` (string, min 1 char): Required
  - `date` (datetime string): Required
  - `notes` (string): Optional
- **Responses**: `201 Created` (record object), `403 Forbidden` (no admin rights), `400 Bad Request`.

#### `GET /api/records/`
Fetch all records. Supports filtering via Query Parameters.
- **Access**: ADMIN, ANALYST, VIEWER
- **Query Parameters (Optional)**: `type`, `category`, `from`, `to`, `page`, `limit`
- **Responses**: `200 OK` (list of records).

#### `GET /api/records/:id`
Fetch a specific record by its ID.
- **Access**: ADMIN, ANALYST, VIEWER
- **Responses**: `200 OK` (record data), `404 Not Found` (invalid ID).

#### `PATCH /api/records/:id`
Update fields on a specific record.
- **Access**: ADMIN only
- **Request Body**: Partial update object with fields inside the creation schema.
- **Responses**: `200 OK` (record updated), `404 Not Found`.

#### `DELETE /api/records/:id`
Delete a financial record.
- **Access**: ADMIN only
- **Responses**: `200 OK` (record deleted), `404 Not Found` (invalid ID).

---

### 4. Dashboards & Analytics
*All routes require an Authorization Bearer token header.*

#### `GET /api/dashboard/summary`
Retrieve an overview summary calculating totals based on existing records.
- **Access**: ADMIN, ANALYST
- **Responses**: `200 OK` (summary data), `403 Forbidden` (VIEWER access attempt).

#### `GET /api/dashboard/trends`
Retrieve categorized historical financial trends.
- **Access**: ADMIN, ANALYST
- **Responses**: `200 OK` (trends data).

---

## Testing

The application includes a comprehensive test suite using **Jest** and **Supertest** to validate all API endpoints, including authentication flows, role-based access control, and CRUD operations. 

### Running Automated Tests

Tests are configured to run serially (`--runInBand`) to guarantee consistent and isolated executions avoiding database race conditions.

To execute the rigorous test suites covering Auth, Users, Records, and Dashboard routes, run:
```bash
npm run test
```

### Manual Testing

If you prefer to hit the endpoints manually using tools like Postman, Insomnia, or cURL:
1. Register a new user at `POST /api/auth/register` or Login at `POST /api/auth/login`.
2. Grab the `token` parameter returned in the root response object under `data`.
3. Attach this token in the headers for all protected route requests:
   - **Key:** `Authorization`
   - **Value:** `Bearer <your-actual-jwt-token-string>`

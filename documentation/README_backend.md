# Travel CRM - Backend API

Production-ready Node.js + Express backend with PostgreSQL for travel agency customer management.

## 🚀 Features

- **JWT Authentication** with access and refresh tokens
- **Role-based Access Control** (Admin & Staff)
- **Fast Customer Search** with PostgreSQL full-text search
- **Audit Logging** for critical operations
- **RESTful API** design
- **Input Validation** and error handling
- **Database Connection Pooling**

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

Create `.env` file from example:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=travel_crm
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production

# CORS
FRONTEND_URL=http://localhost:3000

# Admin User
ADMIN_EMAIL=admin@travelagency.com
ADMIN_PASSWORD=Admin123!
ADMIN_NAME=System Administrator
```

### 3. Setup Database

Create PostgreSQL database:

```bash
psql -U postgres
CREATE DATABASE travel_crm;
\q
```

Run migrations:

```bash
npm run migrate
```

Seed sample data:

```bash
npm run seed
```

### 4. Start Server

Development mode (with auto-reload):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server will run on `http://localhost:5000`

## 📚 API Documentation

### Authentication

#### POST /api/auth/login
Login with email and password.

**Request:**
```json
{
  "email": "admin@travelagency.com",
  "password": "Admin123!"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": 1,
    "email": "admin@travelagency.com",
    "fullName": "System Administrator",
    "role": "admin"
  }
}
```

#### POST /api/auth/refresh
Refresh access token.

**Request:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGc..."
}
```

#### GET /api/auth/me
Get current user info. Requires authentication.

**Headers:**
```
Authorization: Bearer {accessToken}
```

**Response:**
```json
{
  "id": 1,
  "email": "admin@travelagency.com",
  "fullName": "System Administrator",
  "role": "admin"
}
```

### Customers

#### GET /api/customers
Search and list customers. Requires authentication.

**Query Parameters:**
- `query` - Search term (name, phone, IC/Passport, email)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

**Response:**
```json
{
  "customers": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalCount": 50,
    "totalPages": 3
  }
}
```

#### GET /api/customers/:id
Get customer details with booking history. Requires authentication.

#### POST /api/customers
Create new customer. Requires authentication.

**Request:**
```json
{
  "fullName": "Ahmad bin Abdullah",
  "phone": "+60123456789",
  "icPassport": "920101-01-1234",
  "email": "ahmad@email.com",
  "nationality": "Malaysian",
  "customerType": "individual",
  "notes": "VIP customer"
}
```

#### PUT /api/customers/:id
Update customer. Requires authentication.

### Bookings

#### GET /api/bookings
List bookings with filters. Requires authentication.

**Query Parameters:**
- `customerId` - Filter by customer
- `status` - Filter by booking status
- `page` - Page number
- `limit` - Items per page

#### GET /api/bookings/:id
Get booking details. Requires authentication.

#### POST /api/bookings
Create new booking. Requires authentication.

**Request:**
```json
{
  "customerId": 1,
  "packageType": "umrah",
  "packageName": "Umrah Premium Package",
  "travelStartDate": "2026-03-15",
  "travelEndDate": "2026-03-25",
  "numberOfTravelers": 2,
  "price": 12500.00,
  "paymentStatus": "partial",
  "paymentMethod": "transfer",
  "bookingStatus": "confirmed",
  "notes": "Deposit paid"
}
```

#### PUT /api/bookings/:id
Update booking. Requires authentication.

### Users (Admin Only)

#### GET /api/users
List all users. Requires admin role.

#### POST /api/users
Create new user. Requires admin role.

**Request:**
```json
{
  "email": "staff@travelagency.com",
  "password": "Staff123!",
  "fullName": "Staff User",
  "role": "staff"
}
```

#### PUT /api/users/:id
Update user. Requires admin role.

**Request:**
```json
{
  "fullName": "Updated Name",
  "role": "admin",
  "isActive": false
}
```

## 🔒 Security

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens with short expiry (15min access, 7day refresh)
- SQL injection prevention with parameterized queries
- CORS configured for specific origins
- Input validation on all endpoints
- Admin-only routes protected with middleware

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # PostgreSQL connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── userController.js    # User management
│   │   ├── customerController.js # Customer operations
│   │   └── bookingController.js # Booking operations
│   ├── middleware/
│   │   └── auth.js              # JWT verification
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── customerRoutes.js
│   │   └── bookingRoutes.js
│   ├── utils/
│   │   ├── jwt.js               # JWT utilities
│   │   └── auditLog.js          # Audit logging
│   └── server.js                # Express app
├── scripts/
│   ├── migrate.js               # Database migration
│   └── seed.js                  # Sample data seeding
├── schema.sql                   # Database schema
├── package.json
└── .env.example
```

## 🚢 Deployment

### Railway / Render

1. Create PostgreSQL database
2. Set environment variables
3. Deploy from GitHub
4. Run migrations: `npm run migrate`
5. Seed data: `npm run seed`

### Environment Variables for Production

```env
NODE_ENV=production
PORT=5000
DB_HOST=<managed-postgres-host>
DB_NAME=<database-name>
DB_USER=<database-user>
DB_PASSWORD=<database-password>
JWT_SECRET=<strong-secret-key>
JWT_REFRESH_SECRET=<strong-refresh-key>
FRONTEND_URL=<your-frontend-url>
```

## 🧪 Testing

Health check endpoint:

```bash
curl http://localhost:5000/health
```

## 📝 Sample Login Credentials

After running `npm run seed`:

- **Admin:** admin@travelagency.com / Admin123!
- **Staff:** staff@travelagency.com / Staff123!

## 🛟 Troubleshooting

### Database Connection Error

- Verify PostgreSQL is running
- Check DB credentials in `.env`
- Ensure database exists

### Port Already in Use

Change PORT in `.env` file

### CORS Error

Update FRONTEND_URL in `.env` to match your frontend URL

## 📄 License

MIT

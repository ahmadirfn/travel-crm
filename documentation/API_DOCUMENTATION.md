# Travel CRM - API Documentation

Complete API reference for the Travel CRM backend.

## Base URL

Development: `http://localhost:5000/api`
Production: `https://your-domain.com/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer {your_access_token}
```

### Token Lifecycle

- **Access Token:** 15 minutes (use for API requests)
- **Refresh Token:** 7 days (use to get new access token)

## Response Format

### Success Response
```json
{
  "data": {...},
  "message": "Success message"
}
```

### Error Response
```json
{
  "error": "Error message"
}
```

---

## 🔐 Authentication Endpoints

### Login

**POST** `/auth/login`

Authenticate user and receive tokens.

**Request Body:**
```json
{
  "email": "admin@travelagency.com",
  "password": "Admin123!"
}
```

**Response:** `200 OK`
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@travelagency.com",
    "fullName": "System Administrator",
    "role": "admin"
  }
}
```

**Errors:**
- `400` - Missing email or password
- `401` - Invalid credentials
- `401` - Account deactivated

---

### Refresh Token

**POST** `/auth/refresh`

Get new access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:** `200 OK`
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- `400` - Refresh token required
- `401` - Invalid or expired refresh token

---

### Get Current User

**GET** `/auth/me`

Get authenticated user information.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "id": 1,
  "email": "admin@travelagency.com",
  "fullName": "System Administrator",
  "role": "admin"
}
```

**Errors:**
- `401` - No token provided
- `401` - Invalid or expired token
- `404` - User not found

---

## 👥 Customer Endpoints

### Search/List Customers

**GET** `/customers`

Search and paginate customers.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `query` (optional) - Search term for name, phone, IC/Passport, email
- `page` (optional) - Page number (default: 1)
- `limit` (optional) - Items per page (default: 20)

**Example:**
```
GET /customers?query=Ahmad&page=1&limit=20
```

**Response:** `200 OK`
```json
{
  "customers": [
    {
      "id": 1,
      "fullName": "Ahmad bin Abdullah",
      "phone": "+60123456789",
      "icPassport": "920101-01-1234",
      "email": "ahmad@email.com",
      "nationality": "Malaysian",
      "customerType": "individual",
      "notes": "VIP customer",
      "createdBy": 2,
      "createdByName": "Staff User",
      "createdAt": "2026-02-01T10:00:00.000Z",
      "updatedAt": "2026-02-01T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalCount": 50,
    "totalPages": 3
  }
}
```

---

### Get Customer Details

**GET** `/customers/:id`

Get single customer with booking history.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "customer": {
    "id": 1,
    "fullName": "Ahmad bin Abdullah",
    "phone": "+60123456789",
    "icPassport": "920101-01-1234",
    "email": "ahmad@email.com",
    "nationality": "Malaysian",
    "customerType": "individual",
    "notes": "VIP customer",
    "createdBy": 2,
    "createdByName": "Staff User",
    "createdAt": "2026-02-01T10:00:00.000Z",
    "updatedAt": "2026-02-01T10:00:00.000Z"
  },
  "bookings": [
    {
      "id": 1,
      "packageType": "umrah",
      "packageName": "Umrah Premium Package",
      "travelStartDate": "2026-03-15",
      "travelEndDate": "2026-03-25",
      "numberOfTravelers": 2,
      "price": 12500.00,
      "paymentStatus": "partial",
      "paymentMethod": "transfer",
      "bookingStatus": "confirmed",
      "notes": "Deposit paid",
      "createdBy": 2,
      "createdByName": "Staff User",
      "createdAt": "2026-02-01T11:00:00.000Z",
      "updatedAt": "2026-02-01T11:00:00.000Z"
    }
  ]
}
```

**Errors:**
- `404` - Customer not found

---

### Create Customer

**POST** `/customers`

Create new customer.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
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

**Required Fields:**
- `fullName`
- `phone`
- `icPassport`

**Optional Fields:**
- `email`
- `nationality`
- `customerType` (individual | corporate)
- `notes`

**Response:** `201 Created`
```json
{
  "customer": {
    "id": 5,
    "fullName": "Ahmad bin Abdullah",
    "phone": "+60123456789",
    "icPassport": "920101-01-1234",
    "email": "ahmad@email.com",
    "nationality": "Malaysian",
    "customerType": "individual",
    "notes": "VIP customer",
    "createdAt": "2026-02-01T12:00:00.000Z"
  }
}
```

**Errors:**
- `400` - Missing required fields
- `400` - IC/Passport already exists

---

### Update Customer

**PUT** `/customers/:id`

Update existing customer.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "fullName": "Ahmad bin Abdullah Updated",
  "phone": "+60123456789",
  "email": "newemail@email.com",
  "notes": "Updated notes"
}
```

**Response:** `200 OK`
```json
{
  "customer": {
    "id": 1,
    "fullName": "Ahmad bin Abdullah Updated",
    "phone": "+60123456789",
    "icPassport": "920101-01-1234",
    "email": "newemail@email.com",
    "nationality": "Malaysian",
    "customerType": "individual",
    "notes": "Updated notes",
    "updatedAt": "2026-02-01T13:00:00.000Z"
  }
}
```

**Errors:**
- `404` - Customer not found
- `400` - No updates provided

---

## 📅 Booking Endpoints

### List Bookings

**GET** `/bookings`

List bookings with filters and pagination.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `customerId` (optional) - Filter by customer ID
- `status` (optional) - Filter by booking status (pending | confirmed | cancelled)
- `page` (optional) - Page number (default: 1)
- `limit` (optional) - Items per page (default: 20)

**Response:** `200 OK`
```json
{
  "bookings": [
    {
      "id": 1,
      "customerId": 1,
      "customerName": "Ahmad bin Abdullah",
      "customerPhone": "+60123456789",
      "packageType": "umrah",
      "packageName": "Umrah Premium Package",
      "travelStartDate": "2026-03-15",
      "travelEndDate": "2026-03-25",
      "numberOfTravelers": 2,
      "price": 12500.00,
      "paymentStatus": "partial",
      "paymentMethod": "transfer",
      "bookingStatus": "confirmed",
      "notes": "Deposit paid",
      "createdBy": 2,
      "createdByName": "Staff User",
      "createdAt": "2026-02-01T11:00:00.000Z",
      "updatedAt": "2026-02-01T11:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalCount": 30,
    "totalPages": 2
  }
}
```

---

### Get Booking Details

**GET** `/bookings/:id`

Get single booking with customer info.

**Headers:** `Authorization: Bearer {token}`

**Response:** `200 OK`
```json
{
  "booking": {
    "id": 1,
    "customerId": 1,
    "customerName": "Ahmad bin Abdullah",
    "customerPhone": "+60123456789",
    "customerIcPassport": "920101-01-1234",
    "packageType": "umrah",
    "packageName": "Umrah Premium Package",
    "travelStartDate": "2026-03-15",
    "travelEndDate": "2026-03-25",
    "numberOfTravelers": 2,
    "price": 12500.00,
    "paymentStatus": "partial",
    "paymentMethod": "transfer",
    "bookingStatus": "confirmed",
    "notes": "Deposit paid",
    "createdBy": 2,
    "createdByName": "Staff User",
    "createdAt": "2026-02-01T11:00:00.000Z",
    "updatedAt": "2026-02-01T11:00:00.000Z"
  }
}
```

**Errors:**
- `404` - Booking not found

---

### Create Booking

**POST** `/bookings`

Create new booking for customer.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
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
  "notes": "Deposit paid RM5000"
}
```

**Required Fields:**
- `customerId`
- `packageType` (umrah | haji | travel)
- `packageName`
- `travelStartDate` (YYYY-MM-DD)
- `travelEndDate` (YYYY-MM-DD)
- `price`

**Optional Fields:**
- `numberOfTravelers` (default: 1)
- `paymentStatus` (unpaid | partial | paid, default: unpaid)
- `paymentMethod` (cash | transfer | online)
- `bookingStatus` (pending | confirmed | cancelled, default: pending)
- `notes`

**Response:** `201 Created`
```json
{
  "booking": {
    "id": 5,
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
    "notes": "Deposit paid RM5000",
    "createdAt": "2026-02-01T14:00:00.000Z"
  }
}
```

**Errors:**
- `400` - Missing required fields
- `404` - Customer not found
- `400` - End date before start date

---

### Update Booking

**PUT** `/bookings/:id`

Update existing booking.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "paymentStatus": "paid",
  "paymentMethod": "online",
  "bookingStatus": "confirmed",
  "notes": "Fully paid"
}
```

**Response:** `200 OK`
```json
{
  "booking": {
    "id": 1,
    "customerId": 1,
    "packageType": "umrah",
    "packageName": "Umrah Premium Package",
    "travelStartDate": "2026-03-15",
    "travelEndDate": "2026-03-25",
    "numberOfTravelers": 2,
    "price": 12500.00,
    "paymentStatus": "paid",
    "paymentMethod": "online",
    "bookingStatus": "confirmed",
    "notes": "Fully paid",
    "updatedAt": "2026-02-01T15:00:00.000Z"
  }
}
```

**Errors:**
- `404` - Booking not found
- `400` - No updates provided

---

## 🔐 User Management Endpoints (Admin Only)

### List Users

**GET** `/users`

Get all users.

**Headers:** `Authorization: Bearer {token}`

**Requires:** Admin role

**Response:** `200 OK`
```json
{
  "users": [
    {
      "id": 1,
      "email": "admin@travelagency.com",
      "fullName": "System Administrator",
      "role": "admin",
      "isActive": true,
      "createdAt": "2026-01-01T00:00:00.000Z",
      "updatedAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

**Errors:**
- `403` - Admin access required

---

### Create User

**POST** `/users`

Create new user account.

**Headers:** `Authorization: Bearer {token}`

**Requires:** Admin role

**Request Body:**
```json
{
  "email": "newstaff@travelagency.com",
  "password": "Password123!",
  "fullName": "New Staff Member",
  "role": "staff"
}
```

**Required Fields:**
- `email`
- `password` (minimum 6 characters)
- `fullName`
- `role` (admin | staff)

**Response:** `201 Created`
```json
{
  "user": {
    "id": 3,
    "email": "newstaff@travelagency.com",
    "fullName": "New Staff Member",
    "role": "staff",
    "isActive": true,
    "createdAt": "2026-02-01T16:00:00.000Z"
  }
}
```

**Errors:**
- `400` - Missing required fields
- `400` - Email already exists
- `400` - Invalid role
- `400` - Password too short
- `403` - Admin access required

---

### Update User

**PUT** `/users/:id`

Update user account.

**Headers:** `Authorization: Bearer {token}`

**Requires:** Admin role

**Request Body:**
```json
{
  "fullName": "Updated Name",
  "role": "admin",
  "isActive": false
}
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": 2,
    "email": "staff@travelagency.com",
    "fullName": "Updated Name",
    "role": "admin",
    "isActive": false,
    "updatedAt": "2026-02-01T17:00:00.000Z"
  }
}
```

**Errors:**
- `404` - User not found
- `400` - Cannot deactivate own account
- `400` - Invalid role
- `400` - No updates provided
- `403` - Admin access required

---

## 📊 Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (no token or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## 🔄 Audit Logs

All Create, Update, and Delete operations on users, customers, and bookings are automatically logged in the `audit_logs` table with:
- User ID
- Action type
- Entity type and ID
- Timestamp
- Changes (JSON)

---

## 💡 Best Practices

1. **Always refresh tokens** before expiry
2. **Handle 401 errors** by refreshing token or redirecting to login
3. **Validate input** on client-side before sending
4. **Use pagination** for large datasets
5. **Store tokens securely** (httpOnly cookies in production)

---

## 🛟 Common Issues

### Token Expired
- Refresh token or re-login
- Check system time sync

### CORS Error
- Verify FRONTEND_URL in backend .env
- Check request origin

### 403 Forbidden
- Verify user has correct role (admin/staff)
- Check authentication token

---

For implementation examples, see the frontend code in `frontend/lib/api.js`

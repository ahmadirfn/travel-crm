# Travel CRM System - Johor Branch

A complete, production-ready customer relationship management system built specifically for travel agencies. This independent branch system manages customers, bookings, and users with a modern web interface.

## 🎯 Overview

This system is designed for a travel agency branch in Johor, Malaysia, initially supporting 2 staff members with the ability to scale to multiple branches. It features fast customer search, comprehensive booking management, and role-based access control.

## ✨ Key Features

### Core Functionality
- ✅ **Customer Management** - Add, edit, search customers by name/phone/IC/Passport
- ✅ **Booking Management** - Track Umrah, Haji, and general travel packages
- ✅ **User Management** - Admin can create and manage staff accounts
- ✅ **Fast Search** - PostgreSQL full-text search with ILIKE queries
- ✅ **Audit Logging** - Track all critical operations
- ✅ **Role-Based Access** - Admin and Staff roles with different permissions

### Technical Features
- ✅ **JWT Authentication** - Secure token-based auth with refresh tokens
- ✅ **Mobile-First Design** - Fully responsive on all devices
- ✅ **Production-Ready** - Environment configs, error handling, validation
- ✅ **RESTful API** - Clean, documented API endpoints
- ✅ **Database Indexes** - Optimized for fast queries

## 🛠️ Tech Stack

### Backend
- **Node.js** + **Express** - REST API server
- **PostgreSQL** - Relational database with indexes
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Frontend
- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client with interceptors

## 📋 Prerequisites

- Node.js 18 or higher
- PostgreSQL 14 or higher
- npm or yarn

## 🚀 Quick Start

### 1. Clone Repository

```bash
git clone <repository-url>
cd travel-crm
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Create PostgreSQL database
createdb travel_crm

# Run database migration
npm run migrate

# Seed sample data
npm run seed

# Start server
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit if needed (default: http://localhost:5000/api)

# Start development server
npm run dev
```

Frontend runs on `http://localhost:3000`

### 4. Login

Navigate to `http://localhost:3000`

**Demo Credentials:**
- **Admin:** admin@travelagency.com / Admin123!
- **Staff:** staff@travelagency.com / Staff123!

## 📚 Documentation

- [Backend README](backend/README.md) - API documentation, deployment guide
- [Frontend README](frontend/README.md) - UI features, customization
- [Database Schema](backend/schema.sql) - Complete schema with indexes

## 🗄️ Database Schema

### Core Tables

**users** - System users (admin/staff)
- Authentication and authorization
- Role-based permissions

**customers** - Travel agency customers
- Contact information
- IC/Passport tracking
- Customer type (individual/corporate)

**bookings** - Travel bookings
- Package details (Umrah/Haji/Travel)
- Travel dates and travelers
- Payment tracking
- Booking status

**audit_logs** - Activity tracking
- User actions
- Entity changes
- Timestamps

### Key Indexes
- Customer name (full-text search)
- Phone number
- IC/Passport
- Booking dates
- Customer ID in bookings

## 🎯 User Roles

### Admin Role
- ✅ Manage users (create, edit, deactivate)
- ✅ Full access to customers
- ✅ Full access to bookings
- ✅ View audit logs

### Staff Role
- ✅ Add and view customers
- ✅ Add and view bookings
- ❌ Cannot manage users
- ❌ Cannot delete data

## 📱 Mobile Responsiveness

The system is fully mobile-responsive with:
- Touch-friendly buttons (44px minimum)
- Responsive tables and forms
- Mobile-optimized navigation
- Large, easy-to-tap elements

## 🔒 Security Features

- **Password Hashing** - bcrypt with 10 rounds
- **JWT Tokens** - 15min access + 7day refresh
- **SQL Injection Prevention** - Parameterized queries
- **CORS Protection** - Configured origins only
- **Input Validation** - All endpoints validated
- **Role-Based Access** - Middleware enforcement

## 🚢 Deployment Guide

### Backend Deployment (Railway/Render)

1. Create PostgreSQL database instance
2. Deploy backend from repository
3. Set environment variables:
   ```
   NODE_ENV=production
   DB_HOST=<db-host>
   DB_NAME=<db-name>
   DB_USER=<db-user>
   DB_PASSWORD=<db-password>
   JWT_SECRET=<strong-secret>
   JWT_REFRESH_SECRET=<strong-secret>
   FRONTEND_URL=<frontend-url>
   ```
4. Run migration: `npm run migrate`
5. Seed data: `npm run seed`

### Frontend Deployment (Vercel)

1. Import GitHub repository to Vercel
2. Set environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://your-api.com/api
   ```
3. Deploy

## 🧪 Testing the System

### 1. Customer Management
- Add new customer with IC/Passport
- Search by name, phone, or IC
- View customer detail with booking history
- Edit customer information

### 2. Booking Management
- Create booking for existing customer
- Add Umrah/Haji/Travel packages
- Update payment status
- Track booking status

### 3. User Management (Admin)
- Create new staff user
- Change user roles
- Deactivate users

## 📊 Sample Data

After running `npm run seed`, you'll have:
- 1 Admin user
- 1 Staff user
- 4 Sample customers
- 3 Sample bookings (Umrah, Haji, Travel)

## 🔄 API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Customers
- `GET /api/customers` - List/search customers
- `GET /api/customers/:id` - Get customer with bookings
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer

### Bookings
- `GET /api/bookings` - List bookings
- `GET /api/bookings/:id` - Get booking details
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking

### Users (Admin only)
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user

Full API documentation in [Backend README](backend/README.md)

## 🔧 Configuration

### Backend Environment Variables
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=travel_crm
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-key
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@travelagency.com
ADMIN_PASSWORD=Admin123!
```

### Frontend Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🛟 Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify database credentials in `.env`
- Ensure database exists: `createdb travel_crm`

### Frontend can't connect to API
- Verify backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS settings in backend

### Login fails
- Check database has been seeded: `npm run seed`
- Verify credentials match seed data
- Check backend logs for errors

## 📈 Future Enhancements

### Potential Features
- Document upload (visa, tickets)
- Payment installment tracking
- Email notifications
- Report generation (PDF)
- Multi-branch support
- SMS notifications
- WhatsApp integration

## 👥 Support

For issues or questions:
1. Check documentation in `backend/README.md` and `frontend/README.md`
2. Review the code comments
3. Check database schema in `backend/schema.sql`

## 📄 License

MIT License - Free to use and modify

## 🙏 Acknowledgments

Built with modern best practices for travel agency operations in Malaysia.

---

**Ready to use!** Follow the Quick Start guide above to get started in minutes.

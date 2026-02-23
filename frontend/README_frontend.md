# Travel CRM - Frontend

Modern, mobile-responsive React frontend built with Next.js 14 and Tailwind CSS.

## ✨ Features

- **Clean Dashboard** with stats and recent bookings
- **Fast Customer Search** with real-time filtering
- **Booking Management** with full CRUD operations
- **User Management** (Admin only)
- **Mobile-First Design** with Tailwind CSS
- **JWT Authentication** with auto token refresh
- **Role-Based Access Control**
- **Loading States** and error handling

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Running backend API

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment

Create `.env.local` file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production:

```env
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
```

### 3. Start Development Server

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📱 Features Overview

### Authentication
- Secure login with JWT
- Auto token refresh
- Protected routes
- Role-based access

### Dashboard
- Total customers and bookings
- Pending/confirmed bookings count
- Recent bookings table
- Quick navigation

### Customer Management
- Search by name, phone, IC/Passport, email
- Add new customers
- View customer details
- Edit customer information
- View booking history per customer
- Quick "Add Booking" action

### Booking Management
- List all bookings
- Filter by status
- Create new bookings
- Customer search when creating booking
- Edit booking details
- View booking with customer info
- Payment and booking status tracking

### User Management (Admin Only)
- Create new users
- Change user roles (Admin/Staff)
- Activate/deactivate users
- View user list

## 🎨 UI Components

### Reusable Classes (Tailwind)

**Buttons:**
- `btn` - Base button
- `btn-primary` - Blue primary action
- `btn-secondary` - Gray secondary action
- `btn-danger` - Red danger action

**Inputs:**
- `input` - Standard input field
- `label` - Input label

**Cards:**
- `card` - White card container

### Color Scheme

- **Primary:** Blue (600-700)
- **Success:** Green (500-800)
- **Warning:** Yellow (500-800)
- **Danger:** Red (500-800)
- **Neutral:** Gray (50-900)

## 📁 Project Structure

```
frontend/
├── app/
│   ├── (dashboard)/              # Protected dashboard routes
│   │   ├── layout.js             # Dashboard layout with sidebar
│   │   ├── dashboard/page.js     # Dashboard home
│   │   ├── customers/
│   │   │   ├── page.js           # Customer list
│   │   │   ├── new/page.js       # Add customer
│   │   │   └── [id]/page.js      # Customer detail
│   │   ├── bookings/
│   │   │   ├── page.js           # Booking list
│   │   │   ├── new/page.js       # Add booking
│   │   │   └── [id]/page.js      # Booking detail
│   │   └── users/
│   │       └── page.js           # User management (admin)
│   ├── login/page.js             # Login page
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Landing/redirect
│   └── globals.css               # Global styles + Tailwind
├── components/
│   ├── Sidebar.js                # Navigation sidebar
│   └── ProtectedRoute.js         # Auth guard
├── lib/
│   ├── api.js                    # Axios client with interceptors
│   └── AuthContext.js            # Auth state management
├── public/                       # Static assets
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Set environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
   ```
4. Deploy

### Other Platforms

```bash
npm run build
```

Serve the `.next` folder with a Node.js server or deploy the `out` folder for static hosting.

## 🔒 Authentication Flow

1. User logs in at `/login`
2. Backend returns `accessToken` and `refreshToken`
3. Tokens stored in `localStorage`
4. `accessToken` sent with every API request
5. If `accessToken` expires (15min), automatically refresh using `refreshToken`
6. If refresh fails, redirect to login

## 📱 Mobile Responsiveness

- All pages fully responsive
- Touch-friendly buttons (min 44px)
- Mobile-optimized tables
- Responsive grid layouts
- Mobile navigation

## 🎯 User Roles

### Admin
- Full access to all features
- User management
- Create/edit/view customers and bookings

### Staff
- View and create customers
- View and create bookings
- Cannot access user management
- Cannot delete data

## 🧪 Testing the Application

### Login
1. Go to `http://localhost:3000`
2. Use demo credentials:
   - Admin: `admin@travelagency.com` / `Admin123!`
   - Staff: `staff@travelagency.com` / `Staff123!`

### Create Customer
1. Navigate to Customers
2. Click "Add Customer"
3. Fill in required fields (Name, Phone, IC/Passport)
4. Save

### Create Booking
1. From customer detail page, click "Add Booking"
2. Or from Bookings, click "Add Booking" and search customer
3. Fill package details
4. Save

### Search
- Use search bar on Customers page
- Type name, phone, IC/Passport, or email
- Results update on search

## 🛟 Troubleshooting

### API Connection Error

- Check backend is running
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS settings in backend

### Login Not Working

- Clear browser localStorage
- Check backend logs for errors
- Verify credentials

### Token Expired

- Automatic refresh should handle this
- If not working, clear localStorage and re-login

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {...},
      // Add custom colors
    }
  }
}
```

### Add Pages

1. Create file in `app/(dashboard)/yourpage/page.js`
2. Add route to `Sidebar.js`
3. Implement component

## 📄 License

MIT

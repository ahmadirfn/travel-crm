\# Travel CRM System



A full-stack Customer Relationship Management system for travel agencies, specializing in Umrah, Haji, and travel packages.



\## 🚀 Features



\- \*\*Customer Management\*\*: Add, edit, search, and manage customer information

\- \*\*Booking Management\*\*: Create and track travel bookings with multiple package types

\- \*\*User Management\*\*: Role-based access control (Admin \& Staff)

\- \*\*Dashboard\*\*: Real-time statistics and recent bookings overview

\- \*\*Authentication\*\*: Secure JWT-based authentication with token refresh

\- \*\*Search \& Filter\*\*: Fast customer and booking search with PostgreSQL full-text search



\## 🛠️ Tech Stack



\### Frontend

\- \*\*Next.js 14\*\* (App Router)

\- \*\*React 18\*\*

\- \*\*Tailwind CSS\*\*

\- \*\*Axios\*\* for API calls



\### Backend

\- \*\*Node.js\*\* with \*\*Express\*\*

\- \*\*PostgreSQL\*\* database

\- \*\*JWT\*\* authentication

\- \*\*bcrypt\*\* for password hashing



\## 📋 Prerequisites



\- Node.js 18+ 

\- PostgreSQL 14+

\- npm or yarn



\## 🔧 Installation



\### 1. Clone the repository

```bash

git clone https://github.com/YOUR-USERNAME/travel-crm.git

cd travel-crm

```



\### 2. Install Backend Dependencies

```bash

cd backend

npm install

```



\### 3. Install Frontend Dependencies

```bash

cd ../frontend

npm install

```



\### 4. Configure Environment Variables



\*\*Backend (.env)\*\*

```env

PORT=5000

DB\_HOST=localhost

DB\_PORT=5432

DB\_USER=postgres

DB\_PASSWORD=your\_password

DB\_NAME=travel\_crm

JWT\_ACCESS\_SECRET=your\_jwt\_access\_secret

JWT\_REFRESH\_SECRET=your\_jwt\_refresh\_secret

NODE\_ENV=development

```



\*\*Frontend (.env.local)\*\*

```env

NEXT\_PUBLIC\_API\_URL=http://localhost:5000/api

```



\### 5. Setup Database

```bash

cd backend

npm run migrate

npm run seed

```



\### 6. Start Development Servers



\*\*Backend:\*\*

```bash

cd backend

npm run dev

```



\*\*Frontend (in new terminal):\*\*

```bash

cd frontend

npm run dev

```



\## 🔐 Default Login Credentials



\*\*Admin:\*\*

\- Email: `admin@travelagency.com`

\- Password: `Admin123!`



\*\*Staff:\*\*

\- Email: `staff@travelagency.com`

\- Password: `Staff123!`



\## 📱 Usage



1\. Navigate to `http://localhost:3000`

2\. Login with credentials above

3\. Explore the dashboard, manage customers and bookings



\## 🗂️ Project Structure

```

travel-crm/

├── backend/           # Express API

│   ├── src/

│   │   ├── config/    # Database config

│   │   ├── controllers/

│   │   ├── middleware/

│   │   ├── routes/

│   │   └── utils/

│   └── scripts/       # Migration \& seed scripts

├── frontend/          # Next.js app

│   ├── app/           # Pages (App Router)

│   ├── components/    # React components

│   └── lib/           # API client \& context

└── README.md

```



\## 🌟 Key Features Breakdown



\### Customer Management

\- Full CRUD operations

\- Advanced search (name, phone, IC/Passport)

\- Customer type classification (Individual/Corporate)

\- Booking history per customer



\### Booking Management

\- Multiple package types (Umrah, Haji, Travel)

\- Payment tracking (Paid, Partial, Unpaid)

\- Booking status management

\- Date range filtering



\### Dashboard

\- Real-time statistics

\- Recent bookings overview

\- Quick navigation



\## 🔒 Security Features



\- Password hashing with bcrypt

\- JWT token-based authentication

\- Token refresh mechanism

\- SQL injection prevention

\- CORS protection



\## 📄 License



This project is for educational purposes.



\## 👨‍💻 Author



AI - \[GitHub Profile](https://github.com/ahmadirfn)


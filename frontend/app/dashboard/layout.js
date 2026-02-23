'use client';

import Sidebar from '../../components/Sidebar';
   import ProtectedRoute from '../../components/ProtectedRoute';

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 bg-gray-50">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
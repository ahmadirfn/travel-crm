'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '../../../lib/api';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const customersRes = await api.get('/customers?limit=1');
      const bookingsRes = await api.get('/bookings?limit=5');
      
      const allBookings = bookingsRes.data.bookings;
      
      setStats({
        totalCustomers: customersRes.data.pagination.totalCount,
        totalBookings: bookingsRes.data.pagination.totalCount,
        pendingBookings: allBookings.filter(b => b.bookingStatus === 'pending').length,
        confirmedBookings: allBookings.filter(b => b.bookingStatus === 'confirmed').length,
      });
      
      setRecentBookings(allBookings.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="text-sm opacity-90">Total Customers</div>
          <div className="text-3xl font-bold mt-2">{stats.totalCustomers}</div>
          <Link href="/_dashboard/customers" className="text-sm mt-4 inline-block opacity-90 hover:opacity-100">
            View all →
          </Link>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="text-sm opacity-90">Total Bookings</div>
          <div className="text-3xl font-bold mt-2">{stats.totalBookings}</div>
          <Link href="/_dashboard/bookings" className="text-sm mt-4 inline-block opacity-90 hover:opacity-100">
            View all →
          </Link>
        </div>

        <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <div className="text-sm opacity-90">Pending Bookings</div>
          <div className="text-3xl font-bold mt-2">{stats.pendingBookings}</div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="text-sm opacity-90">Confirmed Bookings</div>
          <div className="text-3xl font-bold mt-2">{stats.confirmedBookings}</div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
          <Link href="/_dashboard/bookings" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View all
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No bookings yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Package</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Travel Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Price</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm">{booking.customerName}</td>
                    <td className="py-3 px-4 text-sm">{booking.packageName}</td>
                    <td className="py-3 px-4 text-sm">
                      {new Date(booking.travelStartDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        booking.bookingStatus === 'confirmed' ? 'bg-green-100 text-green-800' :
                        booking.bookingStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {booking.bookingStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-medium">
                      RM {booking.price.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
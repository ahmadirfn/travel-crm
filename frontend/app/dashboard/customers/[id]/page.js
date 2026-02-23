'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import api from '../../../../lib/api';

export default function CustomerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [customer, setCustomer] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (params.id) {
      fetchCustomer();
    }
  }, [params.id]);

  const fetchCustomer = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/customers/${params.id}`);
      setCustomer(response.data.customer);
      setBookings(response.data.bookings || []);
      setFormData(response.data.customer);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching customer:', error);
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData(customer);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await api.put(`/customers/${params.id}`, formData);
      setCustomer(formData);
      setEditing(false);
    } catch (error) {
      alert('Failed to update customer');
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading customer...</p>
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Customer not found</p>
          <button onClick={() => router.push('/dashboard/customers')} className="btn btn-primary mt-4">
            Back to Customers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <button
          onClick={() => router.push('/dashboard/customers')}
          className="text-blue-600 hover:text-blue-700 mb-4"
        >
          ← Back to Customers
        </button>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">{customer.fullName}</h1>
          {!editing && (
            <button onClick={handleEdit} className="btn btn-secondary">
              ✏️ Edit
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Information</h2>

            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="label">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="label">IC/Passport</label>
                    <input
                      type="text"
                      name="icPassport"
                      value={formData.icPassport}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email || ''}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="label">Nationality</label>
                    <input
                      type="text"
                      name="nationality"
                      value={formData.nationality || ''}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Customer Type</label>
                  <select
                    name="customerType"
                    value={formData.customerType || 'individual'}
                    onChange={handleChange}
                    className="input"
                  >
                    <option value="individual">Individual</option>
                    <option value="corporate">Corporate</option>
                  </select>
                </div>
                <div>
                  <label className="label">Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes || ''}
                    onChange={handleChange}
                    className="input"
                    rows="3"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button onClick={handleSave} className="btn btn-primary">
                    ✅ Save Changes
                  </button>
                  <button onClick={handleCancel} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium">{customer.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">IC/Passport</p>
                    <p className="font-medium">{customer.icPassport}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{customer.email || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Nationality</p>
                    <p className="font-medium">{customer.nationality || '-'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Customer Type</p>
                  <p className="font-medium capitalize">{customer.customerType || 'individual'}</p>
                </div>
                {customer.notes && (
                  <div>
                    <p className="text-sm text-gray-600">Notes</p>
                    <p className="font-medium">{customer.notes}</p>
                  </div>
                )}
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600">Added on</p>
                  <p className="font-medium">
                    {new Date(customer.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="card bg-blue-50 border-blue-200">
            <h3 className="font-bold text-gray-900 mb-2">Quick Actions</h3>
            <button
              onClick={() => router.push(`/dashboard/bookings/new?customerId=${customer.id}`)}
              className="w-full btn btn-primary mb-2"
            >
              ➕ Add Booking
            </button>
            <button
              onClick={() => router.push('/dashboard/customers')}
              className="w-full btn btn-secondary"
            >
              View All Customers
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Booking History</h2>
          <span className="text-sm text-gray-600">{bookings.length} booking(s)</span>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No bookings yet</p>
            <button
              onClick={() => router.push(`/dashboard/bookings/new?customerId=${customer.id}`)}
              className="btn btn-primary"
            >
              Create First Booking
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                onClick={() => router.push(`/dashboard/bookings/${booking.id}`)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{booking.packageName}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {booking.packageType} • {new Date(booking.travelStartDate).toLocaleDateString()}
                    </p>
                    <p className="text-sm font-medium text-gray-900 mt-2">
                      RM {booking.price.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        booking.bookingStatus === 'confirmed'
                          ? 'bg-green-100 text-green-800'
                          : booking.bookingStatus === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {booking.bookingStatus}
                    </span>
                    <p className="text-xs text-gray-600 mt-2">
                      {booking.paymentStatus}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
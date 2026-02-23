'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import api from '../../../../lib/api';

export default function BookingDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (params.id) {
      fetchBooking();
    }
  }, [params.id]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/bookings/${params.id}`);
      setBooking(response.data.booking);
      setFormData(response.data.booking);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching booking:', error);
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData(booking);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await api.put(`/bookings/${params.id}`, {
        ...formData,
        numberOfTravelers: parseInt(formData.numberOfTravelers),
        price: parseFloat(formData.price),
      });
      setBooking(formData);
      setEditing(false);
    } catch (error) {
      alert('Failed to update booking');
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      confirmed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentBadge = (status) => {
    const colors = {
      paid: 'bg-green-100 text-green-800',
      partial: 'bg-yellow-100 text-yellow-800',
      unpaid: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading booking...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Booking not found</p>
          <button onClick={() => router.push('/dashboard/bookings')} className="btn btn-primary mt-4">
            Back to Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <button
          onClick={() => router.push('/dashboard/bookings')}
          className="text-blue-600 hover:text-blue-700 mb-4"
        >
          ← Back to Bookings
        </button>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">{booking.packageName}</h1>
          {!editing && (
            <button onClick={handleEdit} className="btn btn-secondary">
              ✏️ Edit
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info Card */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h2>
            <div
              onClick={() => router.push(`/dashboard/customers/${booking.customerId}`)}
              className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer"
            >
              <p className="font-medium text-lg">{booking.customerName}</p>
              <p className="text-sm text-gray-600 mt-1">Click to view customer details →</p>
            </div>
          </div>

          {/* Booking Details Card */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Booking Details</h2>

            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="label">Package Type</label>
                  <select name="packageType" value={formData.packageType} onChange={handleChange} className="input">
                    <option value="umrah">Umrah</option>
                    <option value="haji">Haji</option>
                    <option value="travel">Travel</option>
                  </select>
                </div>
                <div>
                  <label className="label">Package Name</label>
                  <input
                    type="text"
                    name="packageName"
                    value={formData.packageName}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Start Date</label>
                    <input
                      type="date"
                      name="travelStartDate"
                      value={formData.travelStartDate?.split('T')[0]}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="label">End Date</label>
                    <input
                      type="date"
                      name="travelEndDate"
                      value={formData.travelEndDate?.split('T')[0]}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Number of Travelers</label>
                    <input
                      type="number"
                      name="numberOfTravelers"
                      value={formData.numberOfTravelers}
                      onChange={handleChange}
                      className="input"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="label">Price (RM)</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      className="input"
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="label">Payment Status</label>
                    <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange} className="input">
                      <option value="unpaid">Unpaid</option>
                      <option value="partial">Partial</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Payment Method</label>
                    <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} className="input">
                      <option value="cash">Cash</option>
                      <option value="transfer">Bank Transfer</option>
                      <option value="online">Online Payment</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Booking Status</label>
                    <select name="bookingStatus" value={formData.bookingStatus} onChange={handleChange} className="input">
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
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
                    <p className="text-sm text-gray-600">Package Type</p>
                    <p className="font-medium capitalize">{booking.packageType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Number of Travelers</p>
                    <p className="font-medium">{booking.numberOfTravelers} person(s)</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Travel Start Date</p>
                    <p className="font-medium">{new Date(booking.travelStartDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Travel End Date</p>
                    <p className="font-medium">{new Date(booking.travelEndDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Price</p>
                  <p className="font-bold text-2xl text-gray-900">RM {booking.price.toLocaleString()}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Payment Method</p>
                    <p className="font-medium capitalize">{booking.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Payment Status</p>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentBadge(booking.paymentStatus)}`}>
                      {booking.paymentStatus}
                    </span>
                  </div>
                </div>
                {booking.notes && (
                  <div>
                    <p className="text-sm text-gray-600">Notes</p>
                    <p className="font-medium">{booking.notes}</p>
                  </div>
                )}
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600">Booking Created</p>
                  <p className="font-medium">{new Date(booking.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Status</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Booking Status</p>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(booking.bookingStatus)}`}>
                  {booking.bookingStatus}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Payment Status</p>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentBadge(booking.paymentStatus)}`}>
                  {booking.paymentStatus}
                </span>
              </div>
            </div>
          </div>

          <div className="card bg-blue-50 border-blue-200">
            <h3 className="font-bold text-gray-900 mb-3">Quick Actions</h3>
            <button
              onClick={() => router.push(`/dashboard/customers/${booking.customerId}`)}
              className="w-full btn btn-primary mb-2"
            >
              👤 View Customer
            </button>
            <button onClick={() => router.push('/dashboard/bookings')} className="w-full btn btn-secondary">
              📋 All Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
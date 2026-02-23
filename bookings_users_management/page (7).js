'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import api from '@/lib/api';

export default function BookingDetailPage() {
  const router = useRouter();
  const params = useParams();
  const bookingId = params.id;

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/bookings/${bookingId}`);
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
    setFormData(booking);
    setEditing(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      const updateData = {
        packageType: formData.packageType,
        packageName: formData.packageName,
        travelStartDate: formData.travelStartDate,
        travelEndDate: formData.travelEndDate,
        numberOfTravelers: parseInt(formData.numberOfTravelers),
        price: parseFloat(formData.price),
        paymentStatus: formData.paymentStatus,
        paymentMethod: formData.paymentMethod || null,
        bookingStatus: formData.bookingStatus,
        notes: formData.notes || null,
      };

      await api.put(`/bookings/${bookingId}`, updateData);
      setBooking(formData);
      setEditing(false);
    } catch (error) {
      console.error('Error updating booking:', error);
      alert(error.response?.data?.error || 'Failed to update booking');
    }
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
        <div className="card text-center">
          <p className="text-gray-600">Booking not found</p>
          <button onClick={() => router.push('/bookings')} className="btn btn-primary mt-4">
            Back to Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <button
          onClick={() => router.push('/bookings')}
          className="text-blue-600 hover:text-blue-700 font-medium mb-4"
        >
          ← Back to Bookings
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Booking Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booking Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Package Information</h2>
              {!editing ? (
                <button onClick={handleEdit} className="btn btn-primary">
                  ✏️ Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={handleSave} className="btn btn-primary">
                    ✅ Save
                  </button>
                  <button onClick={handleCancel} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              )}
            </div>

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
                  <input name="packageName" value={formData.packageName} onChange={handleChange} className="input" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Start Date</label>
                    <input type="date" name="travelStartDate" value={formData.travelStartDate} onChange={handleChange} className="input" />
                  </div>
                  <div>
                    <label className="label">End Date</label>
                    <input type="date" name="travelEndDate" value={formData.travelEndDate} onChange={handleChange} className="input" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Number of Travelers</label>
                    <input type="number" name="numberOfTravelers" value={formData.numberOfTravelers} onChange={handleChange} className="input" />
                  </div>
                  <div>
                    <label className="label">Price (RM)</label>
                    <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} className="input" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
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
                    <select name="paymentMethod" value={formData.paymentMethod || ''} onChange={handleChange} className="input">
                      <option value="">Not specified</option>
                      <option value="cash">Cash</option>
                      <option value="transfer">Bank Transfer</option>
                      <option value="online">Online Payment</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label">Booking Status</label>
                  <select name="bookingStatus" value={formData.bookingStatus} onChange={handleChange} className="input">
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="label">Notes</label>
                  <textarea name="notes" value={formData.notes || ''} onChange={handleChange} className="input" rows="3" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{booking.packageName}</h3>
                  <span className="inline-block mt-2 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                    {booking.packageType.toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <p className="text-sm text-gray-600">Travel Period</p>
                    <p className="font-medium">
                      {new Date(booking.travelStartDate).toLocaleDateString()} - {new Date(booking.travelEndDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Number of Travelers</p>
                    <p className="font-medium">{booking.numberOfTravelers} person(s)</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Price</p>
                    <p className="text-2xl font-bold text-gray-900">RM {booking.price.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Payment Method</p>
                    <p className="font-medium">{booking.paymentMethod || 'Not specified'}</p>
                  </div>
                </div>
                {booking.notes && (
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">Notes</p>
                    <p className="mt-1">{booking.notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Customer Info */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-medium text-lg">{booking.customerName}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{booking.customerPhone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">IC/Passport</p>
                  <p className="font-medium">{booking.customerIcPassport}</p>
                </div>
              </div>
              <button
                onClick={() => router.push(`/customers/${booking.customerId}`)}
                className="btn btn-secondary mt-4"
              >
                View Customer Profile
              </button>
            </div>
          </div>
        </div>

        {/* Status Card */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Status</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">Booking Status</p>
              <span className={`px-3 py-2 rounded-lg text-sm font-medium inline-block ${
                booking.bookingStatus === 'confirmed' ? 'bg-green-100 text-green-800' :
                booking.bookingStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {booking.bookingStatus.toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Payment Status</p>
              <span className={`px-3 py-2 rounded-lg text-sm font-medium inline-block ${
                booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                booking.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {booking.paymentStatus.toUpperCase()}
              </span>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">Created By</p>
              <p className="font-medium">{booking.createdByName || 'System'}</p>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(booking.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

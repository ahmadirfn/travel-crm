'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import api from '@/lib/api';

export default function NewBookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedCustomerId = searchParams.get('customerId');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [customers, setCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    customerId: preselectedCustomerId || '',
    packageType: 'umrah',
    packageName: '',
    travelStartDate: '',
    travelEndDate: '',
    numberOfTravelers: 1,
    price: '',
    paymentStatus: 'unpaid',
    paymentMethod: '',
    bookingStatus: 'pending',
    notes: '',
  });

  useEffect(() => {
    if (preselectedCustomerId) {
      fetchCustomer(preselectedCustomerId);
    }
  }, [preselectedCustomerId]);

  const fetchCustomer = async (id) => {
    try {
      const response = await api.get(`/customers/${id}`);
      setCustomers([response.data.customer]);
    } catch (error) {
      console.error('Error fetching customer:', error);
    }
  };

  const searchCustomers = async () => {
    if (!searchQuery) return;
    
    try {
      const response = await api.get('/customers', {
        params: { query: searchQuery, limit: 10 },
      });
      setCustomers(response.data.customers);
    } catch (error) {
      console.error('Error searching customers:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/bookings', {
        ...formData,
        price: parseFloat(formData.price),
        numberOfTravelers: parseInt(formData.numberOfTravelers),
      });
      router.push(`/bookings/${response.data.booking.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create booking');
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="text-blue-600 hover:text-blue-700 font-medium mb-4"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Add New Booking</h1>
      </div>

      <div className="card max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Customer Selection */}
          <div>
            <label htmlFor="customerId" className="label">
              Customer <span className="text-red-600">*</span>
            </label>
            {!preselectedCustomerId ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search customer by name, phone, or IC..."
                    className="flex-1 input"
                  />
                  <button
                    type="button"
                    onClick={searchCustomers}
                    className="btn btn-secondary"
                  >
                    🔍 Search
                  </button>
                </div>
                <select
                  id="customerId"
                  name="customerId"
                  value={formData.customerId}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  <option value="">Select a customer</option>
                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.fullName} - {customer.phone}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                {customers[0] && (
                  <>
                    <p className="font-medium">{customers[0].fullName}</p>
                    <p className="text-sm text-gray-600">{customers[0].phone}</p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Package Type */}
          <div>
            <label htmlFor="packageType" className="label">
              Package Type <span className="text-red-600">*</span>
            </label>
            <select
              id="packageType"
              name="packageType"
              value={formData.packageType}
              onChange={handleChange}
              className="input"
              required
            >
              <option value="umrah">Umrah</option>
              <option value="haji">Haji</option>
              <option value="travel">Travel</option>
            </select>
          </div>

          {/* Package Name */}
          <div>
            <label htmlFor="packageName" className="label">
              Package Name <span className="text-red-600">*</span>
            </label>
            <input
              id="packageName"
              name="packageName"
              type="text"
              value={formData.packageName}
              onChange={handleChange}
              className="input"
              placeholder="e.g., Umrah Premium Package - Ramadan 2026"
              required
            />
          </div>

          {/* Travel Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="travelStartDate" className="label">
                Travel Start Date <span className="text-red-600">*</span>
              </label>
              <input
                id="travelStartDate"
                name="travelStartDate"
                type="date"
                value={formData.travelStartDate}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div>
              <label htmlFor="travelEndDate" className="label">
                Travel End Date <span className="text-red-600">*</span>
              </label>
              <input
                id="travelEndDate"
                name="travelEndDate"
                type="date"
                value={formData.travelEndDate}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
          </div>

          {/* Number of Travelers & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="numberOfTravelers" className="label">
                Number of Travelers <span className="text-red-600">*</span>
              </label>
              <input
                id="numberOfTravelers"
                name="numberOfTravelers"
                type="number"
                min="1"
                value={formData.numberOfTravelers}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div>
              <label htmlFor="price" className="label">
                Price (RM) <span className="text-red-600">*</span>
              </label>
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleChange}
                className="input"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* Payment Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="paymentStatus" className="label">
                Payment Status <span className="text-red-600">*</span>
              </label>
              <select
                id="paymentStatus"
                name="paymentStatus"
                value={formData.paymentStatus}
                onChange={handleChange}
                className="input"
                required
              >
                <option value="unpaid">Unpaid</option>
                <option value="partial">Partial</option>
                <option value="paid">Paid</option>
              </select>
            </div>
            <div>
              <label htmlFor="paymentMethod" className="label">
                Payment Method
              </label>
              <select
                id="paymentMethod"
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="input"
              >
                <option value="">Not specified</option>
                <option value="cash">Cash</option>
                <option value="transfer">Bank Transfer</option>
                <option value="online">Online Payment</option>
              </select>
            </div>
          </div>

          {/* Booking Status */}
          <div>
            <label htmlFor="bookingStatus" className="label">
              Booking Status <span className="text-red-600">*</span>
            </label>
            <select
              id="bookingStatus"
              name="bookingStatus"
              value={formData.bookingStatus}
              onChange={handleChange}
              className="input"
              required
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="label">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="input"
              rows="4"
              placeholder="Additional notes about this booking..."
            ></textarea>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary flex-1 py-3 disabled:opacity-50"
            >
              {loading ? 'Creating...' : '✅ Create Booking'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

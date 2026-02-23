'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import api from '../../../../lib/api';

export default function NewBookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedCustomerId = searchParams.get('customerId');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [customers, setCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomerSearch, setShowCustomerSearch] = useState(!preselectedCustomerId);

  const [formData, setFormData] = useState({
    customerId: preselectedCustomerId || '',
    packageType: 'umrah',
    packageName: '',
    travelStartDate: '',
    travelEndDate: '',
    numberOfTravelers: 1,
    price: '',
    paymentStatus: 'unpaid',
    paymentMethod: 'cash',
    bookingStatus: 'pending',
    notes: '',
  });

  useEffect(() => {
    if (preselectedCustomerId) {
      fetchCustomerName(preselectedCustomerId);
    }
  }, [preselectedCustomerId]);

  const fetchCustomerName = async (id) => {
    try {
      const response = await api.get(`/customers/${id}`);
      setCustomers([response.data.customer]);
    } catch (error) {
      console.error('Error fetching customer:', error);
    }
  };

  const searchCustomers = async () => {
    if (!searchQuery.trim()) return;
    try {
      const response = await api.get('/customers', {
        params: { query: searchQuery, limit: 10 },
      });
      setCustomers(response.data.customers);
    } catch (error) {
      console.error('Error searching customers:', error);
    }
  };

  const selectCustomer = (customer) => {
    setFormData({ ...formData, customerId: customer.id });
    setCustomers([customer]);
    setShowCustomerSearch(false);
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
      await api.post('/bookings', {
        ...formData,
        numberOfTravelers: parseInt(formData.numberOfTravelers),
        price: parseFloat(formData.price),
      });
      router.push('/dashboard/bookings');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create booking');
      setLoading(false);
    }
  };

  const selectedCustomer = customers.find((c) => c.id === parseInt(formData.customerId));

  return (
    <div className="p-8">
      <div className="mb-8">
        <button onClick={() => router.back()} className="text-blue-600 hover:text-blue-700 mb-4">
          ← Back
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Create New Booking</h1>
      </div>

      <div className="card max-w-3xl">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Selection */}
          <div>
            <label className="label required">Customer</label>
            {selectedCustomer ? (
              <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div>
                  <p className="font-medium">{selectedCustomer.fullName}</p>
                  <p className="text-sm text-gray-600">{selectedCustomer.phone}</p>
                </div>
                {!preselectedCustomerId && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ ...formData, customerId: '' });
                      setShowCustomerSearch(true);
                    }}
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    Change
                  </button>
                )}
              </div>
            ) : (
              <div>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input flex-1"
                    placeholder="Search customer by name, phone, or IC..."
                  />
                  <button type="button" onClick={searchCustomers} className="btn btn-primary">
                    Search
                  </button>
                </div>
                {customers.length > 0 && (
                  <div className="border border-gray-200 rounded-lg divide-y">
                    {customers.map((customer) => (
                      <div
                        key={customer.id}
                        onClick={() => selectCustomer(customer)}
                        className="p-3 hover:bg-gray-50 cursor-pointer"
                      >
                        <p className="font-medium">{customer.fullName}</p>
                        <p className="text-sm text-gray-600">{customer.phone} • {customer.icPassport}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Package Type */}
          <div>
            <label htmlFor="packageType" className="label required">
              Package Type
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
            <label htmlFor="packageName" className="label required">
              Package Name
            </label>
            <input
              type="text"
              id="packageName"
              name="packageName"
              value={formData.packageName}
              onChange={handleChange}
              className="input"
              placeholder="e.g., Umrah Premium 2024"
              required
            />
          </div>

          {/* Travel Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="travelStartDate" className="label required">
                Start Date
              </label>
              <input
                type="date"
                id="travelStartDate"
                name="travelStartDate"
                value={formData.travelStartDate}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div>
              <label htmlFor="travelEndDate" className="label required">
                End Date
              </label>
              <input
                type="date"
                id="travelEndDate"
                name="travelEndDate"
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
              <label htmlFor="numberOfTravelers" className="label required">
                Number of Travelers
              </label>
              <input
                type="number"
                id="numberOfTravelers"
                name="numberOfTravelers"
                value={formData.numberOfTravelers}
                onChange={handleChange}
                className="input"
                min="1"
                required
              />
            </div>
            <div>
              <label htmlFor="price" className="label required">
                Total Price (RM)
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="input"
                placeholder="10000"
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>

          {/* Payment & Booking Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="paymentStatus" className="label">
                Payment Status
              </label>
              <select
                id="paymentStatus"
                name="paymentStatus"
                value={formData.paymentStatus}
                onChange={handleChange}
                className="input"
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
                <option value="cash">Cash</option>
                <option value="transfer">Bank Transfer</option>
                <option value="online">Online Payment</option>
              </select>
            </div>
            <div>
              <label htmlFor="bookingStatus" className="label">
                Booking Status
              </label>
              <select
                id="bookingStatus"
                name="bookingStatus"
                value={formData.bookingStatus}
                onChange={handleChange}
                className="input"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="label">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="input"
              rows="4"
              placeholder="Additional booking information..."
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading || !formData.customerId}
              className="btn btn-primary flex-1 disabled:opacity-50"
            >
              {loading ? 'Creating...' : '✅ Create Booking'}
            </button>
            <button type="button" onClick={() => router.back()} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
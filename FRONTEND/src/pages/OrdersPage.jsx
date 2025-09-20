import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const OrdersPage = () => {
  const { user } = useAuth();
  
  // Static maintenance staff data
  const [maintenanceStaff, setMaintenanceStaff] = useState([
    {
      id: 1,
      name: 'Mike Johnson',
      specialization: 'Lawn Maintenance',
      rating: 4.8,
      reviews: 24,
      skills: ['Lawn Mowing', 'Garden Maintenance', 'Hedge Trimming'],
      availableTimes: {
        monday: { from: '09:00', to: '17:00', available: true },
        tuesday: { from: '09:00', to: '17:00', available: true },
        wednesday: { from: '09:00', to: '17:00', available: true },
        thursday: { from: '09:00', to: '17:00', available: true },
        friday: { from: '09:00', to: '17:00', available: true },
        saturday: { from: '10:00', to: '15:00', available: false },
        sunday: { from: '10:00', to: '15:00', available: false },
      },
      imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: 2,
      name: 'Sarah Williams',
      specialization: 'Garden Design',
      rating: 4.9,
      reviews: 36,
      skills: ['Flower Planting', 'Landscape Design', 'Soil Preparation'],
      availableTimes: {
        monday: { from: '08:00', to: '16:00', available: true },
        tuesday: { from: '08:00', to: '16:00', available: true },
        wednesday: { from: '08:00', to: '16:00', available: true },
        thursday: { from: '08:00', to: '16:00', available: false },
        friday: { from: '08:00', to: '16:00', available: true },
        saturday: { from: '09:00', to: '13:00', available: true },
        sunday: { from: '10:00', to: '15:00', available: false },
      },
      imageUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: 3,
      name: 'Robert Davis',
      specialization: 'Tree Services',
      rating: 4.7,
      reviews: 19,
      skills: ['Tree Trimming', 'Stump Removal', 'Tree Health Assessment'],
      availableTimes: {
        monday: { from: '07:00', to: '15:00', available: true },
        tuesday: { from: '07:00', to: '15:00', available: true },
        wednesday: { from: '07:00', to: '15:00', available: false },
        thursday: { from: '07:00', to: '15:00', available: true },
        friday: { from: '07:00', to: '15:00', available: true },
        saturday: { from: '08:00', to: '12:00', available: true },
        sunday: { from: '10:00', to: '15:00', available: false },
      },
      imageUrl: 'https://randomuser.me/api/portraits/men/46.jpg',
    },
    {
      id: 4,
      name: 'Emily Chen',
      specialization: 'Irrigation',
      rating: 4.9,
      reviews: 28,
      skills: ['Irrigation Installation', 'Sprinkler Repair', 'Drip System Setup'],
      availableTimes: {
        monday: { from: '09:00', to: '17:00', available: true },
        tuesday: { from: '09:00', to: '17:00', available: true },
        wednesday: { from: '09:00', to: '17:00', available: true },
        thursday: { from: '09:00', to: '17:00', available: true },
        friday: { from: '09:00', to: '17:00', available: false },
        saturday: { from: '10:00', to: '14:00', available: true },
        sunday: { from: '10:00', to: '15:00', available: false },
      },
      imageUrl: 'https://randomuser.me/api/portraits/women/63.jpg',
    },
  ]);

  // Customer's orders
  const [orders, setOrders] = useState([
    {
      id: 1,
      taskType: 'Lawn Maintenance',
      staffId: 1,
      staffName: 'Mike Johnson',
      status: 'scheduled',
      scheduledDate: '2025-09-28',
      scheduledTime: '10:00 - 12:00',
      address: user?.address || '123 Garden Street',
      description: 'Weekly lawn mowing and edge trimming',
      progress: 0,
      createdAt: '2025-09-20',
    },
    {
      id: 2,
      taskType: 'Garden Design',
      staffId: 2,
      staffName: 'Sarah Williams',
      status: 'in-progress',
      scheduledDate: '2025-09-24',
      scheduledTime: '09:00 - 12:00',
      address: user?.address || '123 Garden Street',
      description: 'Front yard flower bed design and planting',
      progress: 60,
      createdAt: '2025-09-15',
    },
    {
      id: 3,
      taskType: 'Tree Services',
      staffId: 3,
      staffName: 'Robert Davis',
      status: 'completed',
      scheduledDate: '2025-09-15',
      scheduledTime: '08:00 - 10:00',
      address: user?.address || '123 Garden Street',
      description: 'Tree trimming for 3 oak trees in backyard',
      progress: 100,
      createdAt: '2025-09-10',
    },
  ]);

  // Modal states
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  
  // Booking form state
  const [bookingForm, setBookingForm] = useState({
    taskType: '',
    scheduledDate: '',
    scheduledTime: '',
    address: user?.address || '',
    description: '',
  });

  // Filter states
  const [serviceFilter, setServiceFilter] = useState('all');
  const [availableTodayOnly, setAvailableTodayOnly] = useState(false);

  // Handle booking form changes
  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm({
      ...bookingForm,
      [name]: value,
    });
  };

  // Handle staff booking
  const handleBookStaff = (staff) => {
    setSelectedStaff(staff);
    setBookingForm({
      taskType: '',
      scheduledDate: '',
      scheduledTime: '',
      address: user?.address || '',
      description: '',
    });
    setIsBookingModalOpen(true);
  };

  // Submit booking
  const handleSubmitBooking = () => {
    // Validation
    if (!bookingForm.taskType || !bookingForm.scheduledDate || !bookingForm.scheduledTime) {
      toast.error('Please fill all required fields');
      return;
    }

    // In a real app, you would send this to your backend
    const newOrder = {
      id: orders.length + 1,
      taskType: bookingForm.taskType,
      staffId: selectedStaff.id,
      staffName: selectedStaff.name,
      status: 'scheduled',
      scheduledDate: bookingForm.scheduledDate,
      scheduledTime: bookingForm.scheduledTime,
      address: bookingForm.address,
      description: bookingForm.description,
      progress: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setOrders([newOrder, ...orders]);
    setIsBookingModalOpen(false);
    toast.success('Maintenance service booked successfully!');
  };

  // View order details
  const handleViewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  // Get today's day name (lowercase)
  const getTodayName = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[new Date().getDay()];
  };

  // Filter staff based on criteria
  const filteredStaff = maintenanceStaff.filter((staff) => {
    // Filter by service type
    if (serviceFilter !== 'all' && staff.specialization !== serviceFilter) {
      return false;
    }

    // Filter by availability today
    if (availableTodayOnly) {
      const today = getTodayName();
      if (!staff.availableTimes[today].available) {
        return false;
      }
    }

    return true;
  });

  // Get progress color based on status
  const getProgressColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-500';
      case 'in-progress':
        return 'bg-yellow-500';
      case 'completed':
        return 'bg-green-500';
      case 'cancelled':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen  bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="mx-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='flex flex-row justify-center mb-8 gap-8 w-full'
        >

          {/* Your Orders Section */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8 w-[800px]">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
              <h2 className="text-xl font-bold text-white">Your Orders Progress</h2>
            </div>
            <div className="p-6">
              {orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium">{order.taskType}</h3>
                          <p className="text-sm text-gray-600">Staff: {order.staffName}</p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="mb-3">
                        <div className="text-sm">
                          <span className="text-gray-600">Date: </span>
                          {order.scheduledDate}
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-600">Time: </span>
                          {order.scheduledTime}
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="flex items-center">
                          <span className="text-sm text-gray-600 mr-2">Progress:</span>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${getProgressColor(order.status)}`}
                              style={{ width: `${order.progress}%` }}
                            ></div>
                          </div>
                          <span className="ml-2 text-sm font-medium">{order.progress}%</span>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleViewOrderDetails(order)}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
                        >
                          View Details
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">You don't have any orders yet.</p>
                  <p className="text-gray-500">Book a maintenance staff below to get started.</p>
                </div>
              )}
            </div>
          </div>

          {/* Available Staff Section */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden w-full">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
              <h2 className="text-xl font-bold text-white">Available Maintenance Staff</h2>
            </div>
            <div className="p-6">
              {/* Filters */}
              <div className="flex flex-wrap gap-4 mb-6 pb-4 border-b border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Service Type
                  </label>
                  <select
                    value={serviceFilter}
                    onChange={(e) => setServiceFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">All Services</option>
                    <option value="Lawn Maintenance">Lawn Maintenance</option>
                    <option value="Garden Design">Garden Design</option>
                    <option value="Tree Services">Tree Services</option>
                    <option value="Irrigation">Irrigation</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={availableTodayOnly}
                      onChange={() => setAvailableTodayOnly(!availableTodayOnly)}
                      className="mr-2 h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Available Today Only</span>
                  </label>
                </div>
              </div>

              {/* Staff List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredStaff.length > 0 ? (
                  filteredStaff.map((staff) => (
                    <motion.div
                      key={staff.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center mb-4">
                        <img
                          src={staff.imageUrl}
                          alt={staff.name}
                          className="w-16 h-16 rounded-full object-cover mr-4"
                        />
                        <div>
                          <h3 className="font-medium">{staff.name}</h3>
                          <p className="text-sm text-gray-600">{staff.specialization}</p>
                          <div className="flex items-center mt-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(staff.rating)
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                            <span className="text-sm text-gray-600 ml-1">
                              ({staff.rating}) {staff.reviews} reviews
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="text-sm font-medium mb-1">Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {staff.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="text-sm font-medium mb-1">Availability</h4>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          {Object.entries(staff.availableTimes)
                            .slice(0, 6)
                            .map(([day, times]) => (
                              <div
                                key={day}
                                className={`p-1 rounded ${
                                  times.available
                                    ? 'bg-green-50 text-green-800'
                                    : 'bg-gray-50 text-gray-400'
                                }`}
                              >
                                <div className="capitalize font-medium">{day.slice(0, 3)}</div>
                                <div>
                                  {times.available ? (
                                    `${times.from} - ${times.to}`
                                  ) : (
                                    'Unavailable'
                                  )}
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleBookStaff(staff)}
                          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                        >
                          Book Now
                        </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-8">
                    <p className="text-gray-500">No maintenance staff available with these filters.</p>
                    <button
                      onClick={() => {
                        setServiceFilter('all');
                        setAvailableTodayOnly(false);
                      }}
                      className="mt-2 text-green-600 hover:text-green-800"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>


      {/* Booking Modal */}
      {isBookingModalOpen && selectedStaff && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-md w-full mx-4 p-6">
            <h3 className="text-xl font-bold mb-4">Book {selectedStaff.name}</h3>
            <form>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Service Type *
                </label>
                <select
                  name="taskType"
                  value={bookingForm.taskType}
                  onChange={handleBookingChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select a service</option>
                  {selectedStaff.skills.map((skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date *
                </label>
                <input
                  type="date"
                  name="scheduledDate"
                  value={bookingForm.scheduledDate}
                  onChange={handleBookingChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time Slot *
                </label>
                <select
                  name="scheduledTime"
                  value={bookingForm.scheduledTime}
                  onChange={handleBookingChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select a time slot</option>
                  <option value="08:00 - 10:00">08:00 - 10:00</option>
                  <option value="10:00 - 12:00">10:00 - 12:00</option>
                  <option value="12:00 - 14:00">12:00 - 14:00</option>
                  <option value="14:00 - 16:00">14:00 - 16:00</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={bookingForm.address}
                  onChange={handleBookingChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Your address"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={bookingForm.description}
                  onChange={handleBookingChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Describe what you need..."
                ></textarea>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitBooking}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Book Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-lg w-full mx-4 p-6">
            <h3 className="text-xl font-bold mb-4">{selectedOrder.taskType} Order Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Status:</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    selectedOrder.status
                  )}`}
                >
                  {selectedOrder.status}
                </span>
              </div>
              <div>
                <span className="font-medium">Staff:</span> {selectedOrder.staffName}
              </div>
              <div>
                <span className="font-medium">Date:</span> {selectedOrder.scheduledDate}
              </div>
              <div>
                <span className="font-medium">Time:</span> {selectedOrder.scheduledTime}
              </div>
              <div>
                <span className="font-medium">Address:</span> {selectedOrder.address}
              </div>
              <div>
                <span className="font-medium">Description:</span> {selectedOrder.description}
              </div>
              <div>
                <span className="font-medium">Order Date:</span> {selectedOrder.createdAt}
              </div>
              <div>
                <span className="font-medium">Progress:</span>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                  <div
                    className={`h-2.5 rounded-full ${getProgressColor(selectedOrder.status)}`}
                    style={{ width: `${selectedOrder.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs mt-1">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowOrderDetails(false)}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
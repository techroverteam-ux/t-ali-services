'use client';
import { useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'provider';
  status: 'active' | 'inactive';
  lastSeen: string;
}

interface Booking {
  id: string;
  userId: string;
  providerId: string;
  service: string;
  status: 'pending' | 'active' | 'completed';
  scheduledAt: string;
  location: string;
}

interface Alert {
  id: string;
  type: 'emergency' | 'warning' | 'info';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'John Doe', email: 'john@email.com', role: 'user', status: 'active', lastSeen: '2 min ago' },
    { id: '2', name: 'Dr. Sarah Wilson', email: 'sarah@email.com', role: 'provider', status: 'active', lastSeen: '1 min ago' }
  ]);

  const [bookings, setBookings] = useState<Booking[]>([
    { id: '1', userId: '1', providerId: '2', service: 'Doctor Visit', status: 'active', scheduledAt: '2024-01-15 14:00', location: '123 Oak St' }
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    { id: '1', type: 'emergency', message: 'Provider location not updated for 5 minutes', timestamp: '2024-01-15 14:05', resolved: false }
  ]);

  const [activeTab, setActiveTab] = useState('dashboard');

  const resolveAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, resolved: true } : alert
    ));
  };

  const DashboardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-blue-500 text-white p-6 rounded-lg">
        <h3 className="text-lg font-semibold">Total Users</h3>
        <p className="text-3xl font-bold">{users.filter(u => u.role === 'user').length}</p>
      </div>
      <div className="bg-green-500 text-white p-6 rounded-lg">
        <h3 className="text-lg font-semibold">Active Providers</h3>
        <p className="text-3xl font-bold">{users.filter(u => u.role === 'provider' && u.status === 'active').length}</p>
      </div>
      <div className="bg-yellow-500 text-white p-6 rounded-lg">
        <h3 className="text-lg font-semibold">Active Bookings</h3>
        <p className="text-3xl font-bold">{bookings.filter(b => b.status === 'active').length}</p>
      </div>
      <div className="bg-red-500 text-white p-6 rounded-lg">
        <h3 className="text-lg font-semibold">Unresolved Alerts</h3>
        <p className="text-3xl font-bold">{alerts.filter(a => !a.resolved).length}</p>
      </div>
    </div>
  );

  const UsersView = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">User Management</h2>
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Role</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Last Seen</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b">
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2">{user.email}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded text-sm ${
                    user.role === 'provider' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded text-sm ${
                    user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-2">{user.lastSeen}</td>
                <td className="px-4 py-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm mr-2">Edit</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">Suspend</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const BookingsView = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Booking Management</h2>
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left">Booking ID</th>
              <th className="px-4 py-2 text-left">Service</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Scheduled</th>
              <th className="px-4 py-2 text-left">Location</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking.id} className="border-b">
                <td className="px-4 py-2">{booking.id}</td>
                <td className="px-4 py-2">{booking.service}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded text-sm ${
                    booking.status === 'active' ? 'bg-green-100 text-green-800' : 
                    booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-4 py-2">{booking.scheduledAt}</td>
                <td className="px-4 py-2">{booking.location}</td>
                <td className="px-4 py-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm mr-2">Track</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const AlertsView = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Safety Alerts</h2>
      <div className="space-y-4">
        {alerts.map(alert => (
          <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${
            alert.type === 'emergency' ? 'border-red-500 bg-red-50' :
            alert.type === 'warning' ? 'border-yellow-500 bg-yellow-50' :
            'border-blue-500 bg-blue-50'
          } ${alert.resolved ? 'opacity-50' : ''}`}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className={`font-semibold ${
                  alert.type === 'emergency' ? 'text-red-800' :
                  alert.type === 'warning' ? 'text-yellow-800' :
                  'text-blue-800'
                }`}>
                  {alert.type.toUpperCase()}
                </h3>
                <p className="text-gray-700 mt-1">{alert.message}</p>
                <p className="text-sm text-gray-500 mt-2">{alert.timestamp}</p>
              </div>
              {!alert.resolved && (
                <button 
                  onClick={() => resolveAlert(alert.id)}
                  className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                >
                  Resolve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">SuperApp Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Admin Panel</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="flex space-x-1 mb-6">
          {['dashboard', 'users', 'bookings', 'alerts'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium ${
                activeTab === tab 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'users' && <UsersView />}
        {activeTab === 'bookings' && <BookingsView />}
        {activeTab === 'alerts' && <AlertsView />}
      </div>
    </div>
  );
}
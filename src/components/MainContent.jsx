import React from "react";
import { 
  LayoutDashboard, 
  MapPin, 
  List, 
  Navigation, 
  Calendar,
  Building2,
  Activity,
  Car,
  DollarSign,
  MessageSquare,
  FileText,
  Settings,
  Users,
  Search,
  Bell,
  User
} from 'lucide-react';
const MainContent = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard Overview</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening with your travel business today.</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              Download Report
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Add New Lead
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-600">Total Leads</p>
            <p className="text-2xl font-bold text-gray-900">1,234</p>
            <p className="text-sm text-green-600">↗ +12% from last month</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-600">Active Bookings</p>
            <p className="text-2xl font-bold text-gray-900">89</p>
            <p className="text-sm text-red-600">↘ -3% from last month</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-600">Revenue (Month)</p>
            <p className="text-2xl font-bold text-gray-900">₹5,67,890</p>
            <p className="text-sm text-green-600">↗ +24% from last month</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-orange-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
            <p className="text-2xl font-bold text-gray-900">12.5%</p>
            <p className="text-sm text-green-600">↗ +1% from last month</p>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inventory Overview */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Inventory Overview</h3>
            <p className="text-sm text-gray-600">Your travel inventory at a glance</p>
          </div>
          <div className="p-6 space-y-4">
            {[
              { label: 'Trip Packages', count: '42 active of 156 total', icon: MapPin },
              { label: 'Hotels Listed', count: '33 active of 89 total', icon: Building2 },
              { label: 'Activities', count: '221 active of 234 total', icon: Activity },
              { label: 'Cab Services', count: '42 active of 45 total', icon: Car }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item.label}</p>
                    <p className="text-sm text-gray-600">{item.count}</p>
                  </div>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-700">View</button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Recent Leads</h3>
                <p className="text-sm text-gray-600">Latest inquiries and their status</p>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              { name: 'Priya Sharma', location: 'Goa • Family Package', amount: '₹45,000', status: 'new', statusColor: 'bg-orange-100 text-orange-800' },
              { name: 'Rahul Kumar', location: 'Kerala • Honeymoon', amount: '₹75,000', status: 'quoted', statusColor: 'bg-blue-100 text-blue-800' },
              { name: 'Amit Patel', location: 'Rajasthan • Cultural Tour', amount: '₹1,20,000', status: 'confirmed', statusColor: 'bg-green-100 text-green-800' },
              { name: 'Sneha Gupta', location: 'Himachal • Adventure', amount: '₹85,000', status: 'negotiating', statusColor: 'bg-yellow-100 text-yellow-800' }
            ].map((lead, index) => (
              <div key={index} className="p-6 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{lead.name}</p>
                  <p className="text-sm text-gray-600">{lead.location}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{lead.amount}</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${lead.statusColor}`}>
                    {lead.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default MainContent;
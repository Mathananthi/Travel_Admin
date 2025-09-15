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
const Footer = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">Quick Actions</h3>
        <p className="text-sm text-gray-600">Common tasks and shortcuts</p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Add Trip', icon: MapPin },
            { label: 'Add Hotel', icon: Building2 },
            { label: 'New Lead', icon: Users },
            { label: 'Create Offer', icon: DollarSign },
            { label: 'Send Quote', icon: FileText },
            { label: 'View Reports', icon: Activity }
          ].map((action, index) => (
            <button
              key={index}
              className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-colors group"
            >
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-100">
                <action.icon className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-900">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Footer;
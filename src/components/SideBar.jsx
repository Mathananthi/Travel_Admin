import React, { useState } from 'react';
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

// Sidebar Component
const SideBar = ({ activeItem, setActiveItem }) => {
  const menuSections = [
    {
      title: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
      ]
    },
    {
      title: 'Trip Management',
      items: [
        { id: 'all-trips', label: 'All Trips', icon: MapPin },
        { id: 'categories', label: 'Categories', icon: List },
        { id: 'destinations', label: 'Destinations', icon: Navigation },
        { id: 'itineraries', label: 'Itineraries', icon: Calendar }
      ]
    },
    {
      title: 'Inventory',
      items: [
        { id: 'hotels', label: 'Hotels', icon: Building2 },
        { id: 'activities', label: 'Activities', icon: Activity },
        { id: 'cab-booking', label: 'Cab Booking', icon: Car }
      ]
    },
    {
      title: 'Sales & Marketing',
      items: [
        { id: 'leads', label: 'Leads', icon: Users },
        { id: 'quotations', label: 'Quotations', icon: FileText },
        { id: 'offers', label: 'Offers & Coupons', icon: DollarSign },
        { id: 'banners', label: 'Banners', icon: MessageSquare }
      ]
    },
    {
      title: 'Content & SEO',
      items: [
        { id: 'cms', label: 'CMS', icon: FileText },
        { id: 'seo', label: 'SEO Settings', icon: Search }
      ]
    },
    {
      title: 'Communication',
      items: [
        { id: 'email', label: 'Email Marketing', icon: MessageSquare },
        { id: 'whatsapp', label: 'WhatsApp Marketing', icon: MessageSquare }
      ]
    },
    {
      title: 'System',
      items: [
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'users', label: 'Users & Roles', icon: Users }
      ]
    }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">WanderCraft</h1>
            <p className="text-xs text-gray-500">Travel Solutions</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveItem(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        activeItem === item.id
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
};
export default SideBar;
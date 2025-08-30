import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HeartIcon, 
  ChatBubbleLeftRightIcon, 
  UserIcon, 
  ShieldCheckIcon, 
  GlobeAltIcon, 
  SparklesIcon, 
  ChartBarIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Navigation = ({ user, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Mock Date', href: '/mock-date', icon: HeartIcon, description: 'Practice dating scenarios' },
    { name: 'Conversation Starters', href: '/conversation-starters', icon: ChatBubbleLeftRightIcon, description: 'Get talking points' },
    { name: 'Personality Assessment', href: '/personality-assessment', icon: UserIcon, description: 'Understand yourself' },
    { name: 'Rejection Handling', href: '/rejection-handling', icon: ShieldCheckIcon, description: 'Build resilience' },
    { name: 'Cultural Guidance', href: '/cultural-guidance', icon: GlobeAltIcon, description: 'Cultural insights' },
    { name: 'Confidence Builder', href: '/confidence-builder', icon: SparklesIcon, description: 'Boost self-esteem' },
    { name: 'Progress Tracker', href: '/progress-tracker', icon: ChartBarIcon, description: 'Track your journey' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg border-b border-purple-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <HeartIcon className="h-8 w-8 text-purple-600" />
              <span className="ml-2 text-xl font-bold text-purple-900">AI Dating Coach</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-purple-100 text-purple-900'
                    : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <item.icon className="h-5 w-5 inline mr-2" />
                {item.name}
              </Link>
            ))}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm text-gray-700">
              <span className="font-medium">{user.username}</span>
              <span className="ml-2 text-purple-600">({user.culture})</span>
            </div>
            <button
              onClick={onLogout}
              className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700 transition-colors"
            >
              Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-purple-600"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-purple-200">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-purple-100 text-purple-900'
                    : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5 inline mr-2" />
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-purple-200">
              <div className="px-3 py-2 text-sm text-gray-700">
                <span className="font-medium">{user.username}</span>
                <span className="ml-2 text-purple-600">({user.culture})</span>
              </div>
              <button
                onClick={() => {
                  onLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full mt-2 bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;

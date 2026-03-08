'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/authContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Truck,
  AlertTriangle,
  TrendingUp,
  Info,
  FileText,
  Zap,
  LogOut,
  ChevronDown,
  Settings,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/tracking', label: 'Live Tracking', icon: Truck },
  { href: '/tolls', label: 'Toll Management', icon: Zap },
  { href: '/alerts', label: 'Alerts', icon: AlertTriangle },
  { href: '/analytics', label: 'Analytics', icon: TrendingUp },
  { href: '/company', label: 'Company Info', icon: Info },
  // { href: '/documentation', label: 'Documentation', icon: FileText },
];

export function Navigation() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="border-b border-slate-700 bg-slate-900 sticky top-0 z-50">
      <div className="flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center gap-4 sm:gap-8 overflow-x-auto flex-1">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Truck className="h-5 sm:h-6 w-5 sm:w-6 text-orange-500" />
            <span className="text-base sm:text-lg font-bold text-white">MineFleet</span>
          </div>
          <div className="flex gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-md px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-colors flex-shrink-0 ${
                    isActive
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              );
            })}
            
            {/* Admin Panel Link */}
            {user?.role === 'admin' && (
              <Link
                href="/admin"
                className={`flex items-center gap-2 rounded-md px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-colors flex-shrink-0 ${
                  pathname.startsWith('/admin')
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Settings className="h-4 w-4" />
                <span className="hidden md:inline">Admin</span>
              </Link>
            )}
          </div>
        </div>

        {/* User Menu */}
        {user && (
          <div className="relative">
            <motion.button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors flex-shrink-0"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="h-8 w-8 rounded-full"
              />
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-white">{user.name}</p>
                <p className="text-xs text-slate-400 capitalize">{user.role}</p>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </motion.button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  className="absolute right-0 mt-2 w-48 rounded-lg border border-slate-700 bg-slate-900 shadow-lg overflow-hidden"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </nav>
  );
}

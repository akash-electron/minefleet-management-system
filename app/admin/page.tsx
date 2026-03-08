'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { AdminOnly } from '@/components/AdminOnly';
import { Truck, Users, AlertTriangle, Settings, BarChart3 } from 'lucide-react';

export default function AdminDashboard() {
  const adminModules = [
    {
      title: 'Vehicle Management',
      description: 'Add, edit, and remove fleet vehicles',
      href: '/admin/vehicles',
      icon: Truck,
      color: 'from-orange-500 to-orange-600',
      count: '50',
    },
    {
      title: 'Driver Management',
      description: 'Manage drivers and monitor performance',
      href: '/admin/drivers',
      icon: Users,
      color: 'from-emerald-500 to-emerald-600',
      count: '50',
    },
    {
      title: 'Alert Management',
      description: 'Monitor and resolve fleet alerts',
      href: '/admin/alerts',
      icon: AlertTriangle,
      color: 'from-red-500 to-red-600',
      count: '8',
    },
    {
      title: 'Toll Management',
      description: 'Manage toll transactions and expenses',
      href: '/admin/tolls',
      icon: BarChart3,
      color: 'from-cyan-500 to-cyan-600',
      count: '156',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <AdminOnly>
      <motion.div
        className="space-y-6 p-4 sm:p-6 min-h-screen"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">
            <Settings className="h-8 w-8 text-orange-500" />
            Admin Dashboard
          </h1>
          <p className="text-slate-400 mt-1">Manage your fleet and system resources</p>
        </motion.div>

        {/* Admin Modules Grid */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {adminModules.map((module) => {
            const Icon = module.icon;
            return (
              <Link key={module.href} href={module.href}>
                <motion.div
                  className="h-full p-6 rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 hover:border-orange-500/30 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${module.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold text-slate-400">{module.count}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{module.title}</h3>
                  <p className="text-sm text-slate-400">{module.description}</p>
                </motion.div>
              </Link>
            );
          })}
        </motion.div>
      </motion.div>
    </AdminOnly>
  );
}

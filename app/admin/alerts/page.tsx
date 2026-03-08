'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { mockAlerts } from '@/lib/mockData';
import { AdminOnly } from '@/components/AdminOnly';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function AdminAlertsPage() {
  const [alerts] = useState(mockAlerts);
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('all');

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'active') return !alert.resolved;
    if (filter === 'resolved') return alert.resolved;
    return true;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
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
            <AlertTriangle className="h-8 w-8 text-red-500" />
            Alert Management
          </h1>
          <p className="text-slate-400 mt-1">Monitor and resolve fleet alerts</p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div variants={itemVariants} className="flex gap-2">
          {(['all', 'active', 'resolved'] as const).map((f) => (
            <motion.button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === f
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Alerts List */}
        <motion.div variants={itemVariants} className="space-y-3">
          {filteredAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-4 rounded-lg border ${
                alert.severity === 'critical'
                  ? 'border-red-700 bg-red-900/20'
                  : alert.severity === 'warning'
                    ? 'border-yellow-700 bg-yellow-900/20'
                    : 'border-slate-700 bg-slate-900/50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium text-white">{alert.message}</p>
                  <p className="text-sm text-slate-400 mt-1">
                    {alert.vehicleId} • {alert.timestamp}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  {alert.resolved ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <Clock className="h-5 w-5 text-yellow-500" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </AdminOnly>
  );
}

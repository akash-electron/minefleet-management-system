'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockDrivers } from '@/lib/mockData';
import { AdminOnly } from '@/components/AdminOnly';
import { Users, Plus, Trash2, Edit2, Search, Award } from 'lucide-react';

export default function AdminDriversPage() {
  const [drivers] = useState(mockDrivers);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.licenseNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                <Users className="h-8 w-8 text-emerald-500" />
                Driver Management
              </h1>
              <p className="text-slate-400 mt-1">Manage your fleet drivers and their performance</p>
            </div>
            <motion.button
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-medium hover:from-emerald-600 hover:to-emerald-700"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="h-4 w-4" />
              Add Driver
            </motion.button>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div variants={itemVariants}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name or license number..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </motion.div>

        {/* Drivers Grid */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence>
            {filteredDrivers.map((driver, idx) => (
              <motion.div
                key={driver.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: idx * 0.05 }}
                className="p-4 rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 hover:border-emerald-500/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-white">{driver.name}</h3>
                    <p className="text-xs text-slate-400">{driver.licenseNumber}</p>
                  </div>
                  <Award className="h-5 w-5 text-emerald-500" />
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Trips:</span>
                    <span className="text-white font-medium">{driver.totalTrips}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Distance:</span>
                    <span className="text-white font-medium">{(driver.totalDistance / 1000).toFixed(0)}k km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Efficiency:</span>
                    <span className="text-emerald-400 font-medium">{driver.averageEfficiency}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Safety Score:</span>
                    <span className="text-emerald-400 font-medium">{driver.safetyScore}/100</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-2 py-1 rounded text-xs bg-slate-700 text-slate-300 hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-center gap-1"
                  >
                    <Edit2 className="h-3 w-3" />
                    Edit
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-2 py-1 rounded text-xs bg-red-900/30 text-red-400 hover:bg-red-900/60 transition-colors flex items-center justify-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    Remove
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredDrivers.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Users className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No drivers found matching your search.</p>
          </motion.div>
        )}
      </motion.div>
    </AdminOnly>
  );
}

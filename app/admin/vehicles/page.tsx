'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockTrucks } from '@/lib/mockData';
import { AdminOnly } from '@/components/AdminOnly';
import { Truck, Plus, Trash2, Edit2, Search } from 'lucide-react';

export default function AdminVehiclesPage() {
  const [trucks] = useState(mockTrucks);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTruck, setSelectedTruck] = useState<string | null>(null);

  const filteredTrucks = trucks.filter(
    (truck) =>
      truck.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      truck.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase())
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
                <Truck className="h-8 w-8 text-orange-500" />
                Vehicle Management
              </h1>
              <p className="text-slate-400 mt-1">Manage and control your fleet vehicles</p>
            </div>
            <motion.button
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium hover:from-orange-600 hover:to-orange-700"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="h-4 w-4" />
              Add Vehicle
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
              placeholder="Search by name or registration..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
            />
          </div>
        </motion.div>

        {/* Vehicles Table */}
        <motion.div
          variants={itemVariants}
          className="rounded-lg border border-slate-700 bg-slate-900 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-800 border-b border-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-300">Vehicle</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-300">Registration</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-300">Driver</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-300">Status</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredTrucks.map((truck, idx) => (
                    <motion.tr
                      key={truck.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`border-b border-slate-700 hover:bg-slate-800/50 transition-colors cursor-pointer ${
                        selectedTruck === truck.id ? 'bg-slate-800' : ''
                      }`}
                      onClick={() =>
                        setSelectedTruck(selectedTruck === truck.id ? null : truck.id)
                      }
                    >
                      <td className="px-4 py-3 font-medium text-white">{truck.name}</td>
                      <td className="px-4 py-3 text-slate-300">{truck.registrationNumber}</td>
                      <td className="px-4 py-3 text-slate-300">{truck.driver}</td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            truck.status === 'active'
                              ? 'bg-green-500/20 text-green-400'
                              : truck.status === 'idle'
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : truck.status === 'maintenance'
                                  ? 'bg-red-500/20 text-red-400'
                                  : 'bg-slate-500/20 text-slate-400'
                          }`}
                        >
                          {truck.status.charAt(0).toUpperCase() + truck.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 rounded hover:bg-slate-700 text-slate-400 hover:text-white"
                          >
                            <Edit2 className="h-4 w-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 rounded hover:bg-red-900/30 text-slate-400 hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Empty State */}
        {filteredTrucks.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Truck className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No vehicles found matching your search.</p>
          </motion.div>
        )}
      </motion.div>
    </AdminOnly>
  );
}

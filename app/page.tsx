'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { KpiCard } from '@/components/KpiCard';
import { MockMap } from '@/components/MockMap';
import { StatusBadge } from '@/components/StatusBadge';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Truck,
  AlertTriangle,
  TrendingUp,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import {
  mockTrucks,
  mockTrips,
  mockAlerts,
  mockAnalyticsData,
  mockCostBreakdown,
  getCompanyMetrics,
  simulateRealTimeUpdates,
} from '@/lib/mockData';
import { formatINR, formatDistance } from '@/lib/utils';

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    // Initialize real-time simulation on component mount
    simulateRealTimeUpdates();
  }, []);
  
  const metrics = getCompanyMetrics();
  const activeAlerts = mockAlerts.filter((a) => !a.resolved);
  const [selectedTruck, setSelectedTruck] = useState(mockTrucks[0]?.id);

      const truckLocations = mockTrucks.map((truck) => ({
    id: truck.id,
    lat: truck.location.lat,
    lng: truck.location.lng,
    name: truck.name,
    status: truck.status,
    registrationNumber: truck.registrationNumber,
    driver: truck.driver,
    speed: truck.location.lat ? Math.random() * 80 : 0,
    fuel: truck.currentLoad ? (truck.currentLoad / truck.capacity) * 100 : 50,
  }));

  const COLORS = ['#f97316', '#06b6d4', '#8b5cf6', '#ec4899', '#f59e0b'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      className="space-y-6 p-4 sm:p-6 min-h-screen"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Fleet Dashboard</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-400">Real-time fleet monitoring and analytics</p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-2 sm:grid-cols-2 md:gap-4 lg:grid-cols-6">
        <KpiCard
          title="Total Vehicles"
          value={metrics.totalFleetSize}
          bgColor="bg-gradient-to-br from-orange-900 to-orange-800"
          icon={<Truck className="h-6 w-6 text-orange-400" />}
        />
        <KpiCard
          title="Active Vehicles"
          value={metrics.activeVehicles}
          bgColor="bg-gradient-to-br from-green-900 to-green-800"
          icon={<MapPin className="h-6 w-6 text-green-400" />}
        />
        <KpiCard
          title="Total Distance"
          value={`${(metrics.totalDistance / 1000).toFixed(1)}k`}
          unit="km"
          bgColor="bg-gradient-to-br from-blue-900 to-blue-800"
        />
        <KpiCard
          title="Total Cost"
          value={formatINR(metrics.totalCost)}
          bgColor="bg-gradient-to-br from-slate-900 to-slate-800"
        />
        <KpiCard
          title="Avg Efficiency"
          value={metrics.averageEfficiency}
          unit="%"
          trend="up"
          trendValue={2}
          bgColor="bg-gradient-to-br from-purple-900 to-purple-800"
        />
        <KpiCard
          title="Avg Fuel Consumption"
          value={metrics.avgFuelConsumption}
          unit="L/100km"
          bgColor="bg-gradient-to-br from-cyan-900 to-cyan-800"
        />
      </motion.div>

      {/* Map and Alerts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-4">
          <h2 className="text-xl font-semibold text-white">Fleet Map</h2>
          <MockMap
            locations={truckLocations}
            selectedId={selectedTruck}
            onSelect={setSelectedTruck}
            height="h-96 md:h-[600px]"
          />
        </div>

        {/* Active Alerts */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Active Alerts</h2>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {activeAlerts.length > 0 ? (
              activeAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex gap-3 rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                  <AlertCircle
                    className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                      alert.severity === 'critical'
                        ? 'text-red-500'
                        : alert.severity === 'warning'
                          ? 'text-yellow-500'
                          : 'text-blue-500'
                    }`}
                  />
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-white">{alert.truckName}</p>
                    <p className="text-slate-400">{alert.message}</p>
                    <StatusBadge status={alert.severity} type="alert" />
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 text-center">
                <p className="text-sm text-slate-400">No active alerts</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Efficiency Trend */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
          <h2 className="mb-4 text-base sm:text-lg font-semibold text-white">Efficiency Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockAnalyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#f97316"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Breakdown */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
          <h2 className="mb-4 text-base sm:text-lg font-semibold text-white">Cost Breakdown</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={mockCostBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percentage }) => `${category} ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="amount"
              >
                {mockCostBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Trips */}
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
        <h2 className="mb-4 text-base sm:text-lg font-semibold text-white">Recent Trips</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-2 sm:px-4 py-2 text-left font-semibold text-slate-300">Truck</th>
                <th className="px-2 sm:px-4 py-2 text-left font-semibold text-slate-300 hidden md:table-cell">Route</th>
                <th className="px-2 sm:px-4 py-2 text-right font-semibold text-slate-300">
                  Dist
                </th>
                <th className="px-2 sm:px-4 py-2 text-right font-semibold text-slate-300">Cost</th>
                <th className="px-2 sm:px-4 py-2 text-left font-semibold text-slate-300">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockTrips.slice(0, 5).map((trip) => (
                <tr key={trip.id} className="border-b border-slate-700 hover:bg-slate-800">
                  <td className="px-2 sm:px-4 py-3 text-white text-xs sm:text-sm">{trip.truckName}</td>
                  <td className="px-2 sm:px-4 py-3 text-slate-300 hidden md:table-cell text-xs">
                    {trip.startLocation} → {trip.endLocation}
                  </td>
                  <td className="px-2 sm:px-4 py-3 text-right text-slate-300 text-xs sm:text-sm">{formatDistance(trip.distance)}</td>
                  <td className="px-2 sm:px-4 py-3 text-right text-slate-300 text-xs sm:text-sm">{formatINR(trip.cost)}</td>
                  <td className="px-2 sm:px-4 py-3">
                    <StatusBadge status={trip.status} type="trip" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

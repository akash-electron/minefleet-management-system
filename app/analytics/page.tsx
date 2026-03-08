'use client';

import React from 'react';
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
  ScatterChart,
  Scatter,
} from 'recharts';
import {
  mockAnalyticsData,
  mockDrivers,
  mockTrucks,
  getCompanyMetrics,
} from '@/lib/mockData';
import { formatINR, formatDistance } from '@/lib/utils';
import { KpiCard } from '@/components/KpiCard';
import { TrendingUp, Gauge, Fuel, Clock } from 'lucide-react';

export default function Analytics() {
  const metrics = getCompanyMetrics();

  // Driver performance data
  const driverPerformance = mockDrivers.map((driver) => ({
    name: driver.name,
    efficiency: driver.averageEfficiency,
    safety: driver.safetyScore,
    trips: driver.totalTrips,
  }));

  // Truck efficiency ranking
  const truckEfficiency = mockTrucks
    .sort((a, b) => b.efficiency - a.efficiency)
    .slice(0, 5)
    .map((truck) => ({
      name: truck.name,
      efficiency: truck.efficiency,
      fuel: truck.fuelConsumption,
    }));

  return (
    <div className="space-y-6 p-4 sm:p-6 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Analytics</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-400">Fleet performance and efficiency metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Distance"
          value={`${(metrics.totalDistance / 1000).toFixed(0)}k`}
          unit="km"
          trend="up"
          trendValue={12}
          bgColor="bg-gradient-to-br from-blue-900 to-blue-800"
          icon={<Clock className="h-6 w-6 text-blue-400" />}
        />
        <KpiCard
          title="Total Cost"
          value={formatINR(metrics.totalCost)}
          trend="up"
          trendValue={8}
          bgColor="bg-gradient-to-br from-slate-900 to-slate-800"
        />
        <KpiCard
          title="Avg Efficiency"
          value={metrics.averageEfficiency}
          unit="%"
          trend="up"
          trendValue={3}
          bgColor="bg-gradient-to-br from-green-900 to-green-800"
          icon={<Gauge className="h-6 w-6 text-green-400" />}
        />
        <KpiCard
          title="On-Time Delivery"
          value="94"
          unit="%"
          trend="stable"
          trendValue={0}
          bgColor="bg-gradient-to-br from-orange-900 to-orange-800"
          icon={<TrendingUp className="h-6 w-6 text-orange-400" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Distance Trend */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Distance Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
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
                dataKey="distance"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Trend */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Cost Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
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
                dataKey="cost"
                stroke="#f97316"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Efficiency Metrics */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Efficiency & Fuel Metrics</h2>
          <ResponsiveContainer width="100%" height={300}>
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
              <Legend />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="fuel"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Trips per Day */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Trips per Day</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockAnalyticsData}>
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
              <Bar dataKey="trips" fill="#06b6d4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Tables */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Top Performing Trucks */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Top Performing Trucks</h2>
          <div className="space-y-2">
            {truckEfficiency.map((truck, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 p-3"
              >
                <div>
                  <p className="font-medium text-white">{truck.name}</p>
                  <p className="text-sm text-slate-400">
                    Fuel: {truck.fuel} L/100km
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-400">{truck.efficiency}%</p>
                  <p className="text-xs text-slate-400">Efficiency</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver Performance */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Driver Performance</h2>
          <div className="space-y-2">
            {driverPerformance.map((driver, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 p-3"
              >
                <div>
                  <p className="font-medium text-white">{driver.name}</p>
                  <p className="text-sm text-slate-400">
                    {driver.trips} trips
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-400">{driver.efficiency}%</p>
                    <p className="text-xs text-slate-400">Efficiency</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-orange-400">{driver.safety}%</p>
                    <p className="text-xs text-slate-400">Safety</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

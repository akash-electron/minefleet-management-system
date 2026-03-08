'use client';

import React, { useState, useMemo } from 'react';
import { StatusBadge } from '@/components/StatusBadge';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { mockTollTransactions, mockAnalyticsData } from '@/lib/mockData';
import { formatINR } from '@/lib/utils';
import { DollarSign, AlertCircle } from 'lucide-react';

export default function TollManagement() {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = useMemo(() => {
    return mockTollTransactions.filter((toll) => {
      const matchesType = filterType === 'all' || toll.type === filterType;
      const matchesStatus = filterStatus === 'all' || toll.status === filterStatus;
      const matchesSearch =
        toll.truckName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        toll.tollGate.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesStatus && matchesSearch;
    });
  }, [filterType, filterStatus, searchQuery]);

  const totalAmount = filteredTransactions.reduce((sum, toll) => sum + toll.amount, 0);
  const pendingAmount = filteredTransactions
    .filter((t) => t.status === 'pending')
    .reduce((sum, toll) => sum + toll.amount, 0);
  const disputedAmount = filteredTransactions
    .filter((t) => t.status === 'disputed')
    .reduce((sum, toll) => sum + toll.amount, 0);

  // Monthly cost data (in INR)
  const monthlyCostData = [
    { month: 'Jan', amount: 85000 },
    { month: 'Feb', amount: 92000 },
    { month: 'Mar', amount: 88000 },
    { month: 'Apr', amount: 96000 },
    { month: 'May', amount: 102000 },
    { month: 'Jun', amount: 98000 },
  ];

  // Cost breakdown by type (in INR)
  const costByType = [
    { type: 'Gate', amount: 125000 },
    { type: 'Vignette', amount: 82000 },
    { type: 'Special', amount: 21000 },
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Toll Management</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-400">Track toll transactions and expenses</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-slate-400">Total Amount</p>
          <p className="mt-2 text-lg sm:text-xl font-bold text-white line-clamp-1">{formatINR(totalAmount)}</p>
          <p className="mt-1 text-xs text-slate-400">
            {filteredTransactions.length} trans.
          </p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-slate-400">Pending</p>
          <p className="mt-2 text-lg sm:text-xl font-bold text-yellow-400 line-clamp-1">{formatINR(pendingAmount)}</p>
          <p className="mt-1 text-xs text-slate-400">
            {mockTollTransactions.filter((t) => t.status === 'pending').length} trans.
          </p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-slate-400">Disputed</p>
          <p className="mt-2 text-lg sm:text-xl font-bold text-red-400 line-clamp-1">{formatINR(disputedAmount)}</p>
          <p className="mt-1 text-xs text-slate-400">
            {mockTollTransactions.filter((t) => t.status === 'disputed').length} dis.
          </p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-slate-400">Avg/Month</p>
          <p className="mt-2 text-lg sm:text-xl font-bold text-orange-400 line-clamp-1">{formatINR(9300)}</p>
          <p className="mt-1 text-xs text-slate-400">Last 6m</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Monthly Cost */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
          <h2 className="mb-4 text-base sm:text-lg font-semibold text-white">Monthly Toll Costs</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyCostData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="amount" fill="#f97316" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Cost by Type */}
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
          <h2 className="mb-4 text-base sm:text-lg font-semibold text-white">Toll Costs by Type</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={costByType} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="type" type="category" stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="amount" fill="#06b6d4" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-4">
        <h2 className="mb-4 text-lg font-semibold text-white">Transaction Filters</h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-2 flex-wrap">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            <option value="all">All Types</option>
            <option value="gate">Gate</option>
            <option value="vignette">Vignette</option>
            <option value="special">Special</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="disputed">Disputed</option>
          </select>

          <input
            type="text"
            placeholder="Search by truck or gate..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Transactions ({filteredTransactions.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Date</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Truck</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Toll Gate</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Type</th>
                <th className="px-4 py-2 text-right font-semibold text-slate-300">Amount</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Status</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Transaction ID</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((toll) => (
                  <tr key={toll.id} className="border-b border-slate-700 hover:bg-slate-800">
                    <td className="px-4 py-3 text-slate-300">{toll.date}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-white">{toll.truckName}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{toll.tollGate}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-full border border-slate-600 bg-slate-800 px-2 py-1 text-xs font-medium text-slate-200 capitalize">
                        {toll.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-white">
                      {formatINR(toll.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={toll.status} type="toll" />
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">{toll.transactionId}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center">
                    <AlertCircle className="mx-auto mb-2 h-8 w-8 text-slate-500" />
                    <p className="text-slate-400">No transactions found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

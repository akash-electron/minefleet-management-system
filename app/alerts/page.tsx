'use client';

import React, { useState, useMemo } from 'react';
import { StatusBadge } from '@/components/StatusBadge';
import { mockAlerts } from '@/lib/mockData';
import { AlertCircle, CheckCircle2, Filter } from 'lucide-react';

export default function Alerts() {
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterResolved, setFilterResolved] = useState<string>('unresolved');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAlerts = useMemo(() => {
    return mockAlerts.filter((alert) => {
      const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
      const matchesType = filterType === 'all' || alert.type === filterType;
      const matchesResolved =
        filterResolved === 'all' ||
        (filterResolved === 'resolved' && alert.resolved) ||
        (filterResolved === 'unresolved' && !alert.resolved);
      const matchesSearch =
        alert.truckName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.message.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSeverity && matchesType && matchesResolved && matchesSearch;
    });
  }, [filterSeverity, filterType, filterResolved, searchQuery]);

  const alertCounts = {
    total: mockAlerts.length,
    critical: mockAlerts.filter((a) => a.severity === 'critical' && !a.resolved).length,
    warning: mockAlerts.filter((a) => a.severity === 'warning' && !a.resolved).length,
    info: mockAlerts.filter((a) => a.severity === 'info' && !a.resolved).length,
    resolved: mockAlerts.filter((a) => a.resolved).length,
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-900 border-red-700';
      case 'warning':
        return 'bg-yellow-900 border-yellow-700';
      case 'info':
        return 'bg-blue-900 border-blue-700';
      default:
        return 'bg-slate-900 border-slate-700';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'info':
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Alerts & Notifications</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-400">Fleet maintenance, safety, and efficiency alerts</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-5">
        <div className="rounded-lg border border-red-700 bg-red-900 bg-opacity-50 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-red-300">Critical</p>
          <p className="mt-2 text-lg sm:text-2xl font-bold text-white">{alertCounts.critical}</p>
        </div>
        <div className="rounded-lg border border-yellow-700 bg-yellow-900 bg-opacity-50 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-yellow-300">Warnings</p>
          <p className="mt-2 text-lg sm:text-2xl font-bold text-white">{alertCounts.warning}</p>
        </div>
        <div className="rounded-lg border border-blue-700 bg-blue-900 bg-opacity-50 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-blue-300">Info</p>
          <p className="mt-2 text-lg sm:text-2xl font-bold text-white">{alertCounts.info}</p>
        </div>
        <div className="rounded-lg border border-green-700 bg-green-900 bg-opacity-50 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-green-300">Resolved</p>
          <p className="mt-2 text-lg sm:text-2xl font-bold text-white">{alertCounts.resolved}</p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-medium text-slate-300">Total</p>
          <p className="mt-2 text-lg sm:text-2xl font-bold text-white">{alertCounts.total}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Filter className="h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
          <h2 className="text-base sm:text-lg font-semibold text-white">Filter Alerts</h2>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-2 flex-wrap">
          <select
            value={filterResolved}
            onChange={(e) => setFilterResolved(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="unresolved">Active</option>
            <option value="resolved">Resolved</option>
          </select>

          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            <option value="all">All Types</option>
            <option value="maintenance">Maintenance</option>
            <option value="efficiency">Efficiency</option>
            <option value="fuel">Fuel</option>
            <option value="location">Location</option>
            <option value="safety">Safety</option>
          </select>

          <input
            type="text"
            placeholder="Search alerts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex gap-4 rounded-lg border p-4 ${getSeverityColor(alert.severity)} ${
                alert.resolved ? 'opacity-60' : ''
              }`}
            >
              <div className="flex-shrink-0 pt-1">{getSeverityIcon(alert.severity)}</div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{alert.truckName}</h3>
                    <p className="mt-1 text-sm text-slate-200">{alert.message}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="inline-flex text-xs font-medium px-2 py-1 rounded bg-black bg-opacity-30 text-slate-200 capitalize">
                        {alert.type}
                      </span>
                      <StatusBadge status={alert.severity} type="alert" />
                      {alert.resolved && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded bg-green-900 text-green-200 border border-green-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Resolved
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs text-slate-300">
                      {new Date(alert.timestamp).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-slate-400">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-8 text-center">
            <AlertCircle className="mx-auto mb-4 h-12 w-12 text-slate-500" />
            <p className="text-lg font-medium text-white">No alerts found</p>
            <p className="mt-1 text-sm text-slate-400">
              Try adjusting your filters to see more alerts
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

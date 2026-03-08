'use client';

import React, { useState, useMemo } from 'react';
import { MockMap } from '@/components/MockMap';
import { StatusBadge } from '@/components/StatusBadge';
import { mockTrucks, mockTrips, simulateRealTimeUpdates } from '@/lib/mockData';
import { formatDistance, formatSpeed, formatFuelEfficiency } from '@/lib/utils';
import { MapPin, Fuel, Gauge, Clock } from 'lucide-react';

export default function LiveTracking() {
  const [selectedTruck, setSelectedTruck] = useState(mockTrucks[0]?.id);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedTruckData = mockTrucks.find((t) => t.id === selectedTruck);

  const filteredTrucks = useMemo(() => {
    return mockTrucks.filter((truck) => {
      const matchesStatus = statusFilter === 'all' || truck.status === statusFilter;
      const matchesSearch =
        truck.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        truck.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        truck.driver.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, searchQuery]);

  const truckLocations = filteredTrucks.map((truck) => ({
    id: truck.id,
    lat: truck.location.lat,
    lng: truck.location.lng,
    name: truck.name,
  }));

  const currentTrip = mockTrips.find(
    (trip) => trip.truckId === selectedTruck && trip.status === 'in-progress'
  );

  return (
    <div className="space-y-6 p-4 sm:p-6 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Live Tracking</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-400">Real-time vehicle location and status monitoring</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Map */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-4">
            <h2 className="mb-4 text-base sm:text-lg font-semibold text-white">Fleet Map</h2>
            <MockMap
              locations={truckLocations}
              selectedId={selectedTruck}
              onSelect={setSelectedTruck}
              height="h-96 md:h-[600px]"
            />
          </div>
        </div>

        {/* Vehicle Details Panel */}
        <div className="space-y-4">
          {selectedTruckData && (
            <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedTruckData.name}</h3>
                <p className="text-sm text-slate-400">{selectedTruckData.registrationNumber}</p>
              </div>

              <div className="space-y-3 border-t border-slate-700 pt-4">
                <div className="flex items-start justify-between">
                  <span className="text-sm text-slate-400">Status</span>
                  <StatusBadge status={selectedTruckData.status} type="truck" />
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-sm text-slate-400">Driver</span>
                  <span className="text-sm font-medium text-white">{selectedTruckData.driver}</span>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-sm text-slate-400">Location</span>
                  <span className="text-right text-sm font-medium text-white">
                    {selectedTruckData.location.address}
                  </span>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-sm text-slate-400">Load</span>
                  <span className="text-sm font-medium text-white">
                    {selectedTruckData.currentLoad}/{selectedTruckData.capacity} tons
                  </span>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-sm text-slate-400">Efficiency</span>
                  <span className="text-sm font-medium text-white">
                    {selectedTruckData.efficiency}%
                  </span>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-sm text-slate-400">Fuel Consumption</span>
                  <span className="text-sm font-medium text-white">
                    {formatFuelEfficiency(selectedTruckData.fuelConsumption)}
                  </span>
                </div>
              </div>

              {currentTrip && (
                <div className="border-t border-slate-700 pt-4 space-y-2">
                  <h4 className="font-semibold text-white text-sm">Current Trip</h4>
                  <div className="space-y-1 text-xs">
                    <p className="text-slate-400">
                      From: <span className="text-slate-200">{currentTrip.startLocation}</span>
                    </p>
                    <p className="text-slate-400">
                      To: <span className="text-slate-200">{currentTrip.endLocation}</span>
                    </p>
                    <p className="text-slate-400">
                      Distance: <span className="text-slate-200">{formatDistance(currentTrip.distance)}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-4">
        <h2 className="mb-4 text-lg font-semibold text-white">Fleet Status</h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setStatusFilter('all')}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                statusFilter === 'all'
                  ? 'bg-orange-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                statusFilter === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setStatusFilter('idle')}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                statusFilter === 'idle'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Idle
            </button>
            <button
              onClick={() => setStatusFilter('maintenance')}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                statusFilter === 'maintenance'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Maintenance
            </button>
          </div>
          <input
            type="text"
            placeholder="Search by truck name or driver..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Fleet Table */}
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
        <h2 className="mb-4 text-lg font-semibold text-white">Vehicles ({filteredTrucks.length})</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Vehicle</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Driver</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Location</th>
                <th className="px-4 py-2 text-center font-semibold text-slate-300">Load</th>
                <th className="px-4 py-2 text-center font-semibold text-slate-300">Efficiency</th>
                <th className="px-4 py-2 text-center font-semibold text-slate-300">Fuel</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-300">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrucks.map((truck) => (
                <tr
                  key={truck.id}
                  onClick={() => setSelectedTruck(truck.id)}
                  className={`cursor-pointer border-b border-slate-700 transition-colors ${
                    selectedTruck === truck.id ? 'bg-slate-800' : 'hover:bg-slate-800'
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="font-semibold text-white">{truck.name}</div>
                    <div className="text-xs text-slate-400">{truck.registrationNumber}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{truck.driver}</td>
                  <td className="px-4 py-3 text-slate-300">{truck.location.address}</td>
                  <td className="px-4 py-3 text-center text-slate-300">
                    {truck.currentLoad}/{truck.capacity}
                  </td>
                  <td className="px-4 py-3 text-center text-slate-300">{truck.efficiency}%</td>
                  <td className="px-4 py-3 text-center text-slate-300">
                    {truck.fuelConsumption} L
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={truck.status} type="truck" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

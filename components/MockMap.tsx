'use client';

import React, { useState } from 'react';
import { Truck, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface TruckLocation extends Location {
  status?: 'active' | 'idle' | 'maintenance' | 'offline';
  registrationNumber?: string;
  driver?: string;
  speed?: number;
  fuel?: number;
}

interface Location {
  lat: number;
  lng: number;
  name: string;
  id: string;
}

interface MockMapProps {
  locations: TruckLocation[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  height?: string;
}

// Simple mercator projection adjusted for India region
const mercatorProject = (lat: number, lng: number) => {
  const centerLat = 20;
  const centerLng = 78;
  const x = ((lng - centerLng) / 10) * 400 + 200;
  const latRad = (lat * Math.PI) / 180;
  const y = 200 - (Math.log(Math.tan(Math.PI / 4 + latRad / 2)) / Math.PI) * 128;
  return { x, y };
};

// Define mining regions
const miningRegions = [
  { name: 'Jharkhand', center: { lat: 23.6, lng: 85.3 }, radius: 90 },
  { name: 'Odisha', center: { lat: 20.9, lng: 85.1 }, radius: 85 },
  { name: 'Chhattisgarh', center: { lat: 21.9, lng: 81.6 }, radius: 95 },
  { name: 'Rajasthan', center: { lat: 27.0, lng: 74.2 }, radius: 120 },
];

export function MockMap({ locations, selectedId, onSelect, height = 'h-96' }: MockMapProps) {
  const [zoom, setZoom] = useState(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const positions = locations.map((loc) => ({
    ...loc,
    pos: mercatorProject(loc.lat, loc.lng),
  }));

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active':
        return { bg: 'bg-green-500', border: 'border-green-400', text: 'text-green-400' };
      case 'idle':
        return { bg: 'bg-yellow-500', border: 'border-yellow-400', text: 'text-yellow-400' };
      case 'maintenance':
        return { bg: 'bg-red-500', border: 'border-red-400', text: 'text-red-400' };
      case 'offline':
        return { bg: 'bg-slate-600', border: 'border-slate-500', text: 'text-slate-400' };
      default:
        return { bg: 'bg-orange-500', border: 'border-orange-400', text: 'text-orange-400' };
    }
  };

  const selectedTruck = positions.find((p) => p.id === selectedId);
  const colors = getStatusColor(selectedTruck?.status);

  return (
    <div className={`relative w-full ${height} overflow-hidden rounded-lg border border-slate-700 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950`}>
      {/* Stylized Map Background */}
      <div className="absolute inset-0">
        <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 400">
          {/* Terrain background with subtle patterns */}
          <defs>
            <radialGradient id="terrainGradient" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.08)" />
              <stop offset="100%" stopColor="rgba(6, 182, 212, 0.02)" />
            </radialGradient>
            <linearGradient id="roadPattern" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(71, 85, 105, 0.15)" />
              <stop offset="50%" stopColor="rgba(71, 85, 105, 0.05)" />
              <stop offset="100%" stopColor="rgba(71, 85, 105, 0.15)" />
            </linearGradient>
          </defs>

          {/* Road patterns */}
          <rect width="400" height="400" fill="url(#roadPattern)" />

          {/* Mining regions */}
          {miningRegions.map((region, idx) => {
            const center = mercatorProject(region.center.lat, region.center.lng);
            return (
              <g key={idx}>
                <circle
                  cx={center.x}
                  cy={center.y}
                  r={region.radius * 0.8}
                  fill="rgba(139, 92, 246, 0.05)"
                  stroke="rgba(139, 92, 246, 0.2)"
                  strokeWidth="1"
                  strokeDasharray="3,3"
                />
                <text
                  x={center.x}
                  y={center.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="rgba(148, 163, 184, 0.4)"
                  fontSize="11"
                  fontWeight="500"
                >
                  {region.name}
                </text>
              </g>
            );
          })}

          {/* Terrain gradient overlay */}
          <rect width="400" height="400" fill="url(#terrainGradient)" />
        </svg>
      </div>

      {/* Map Markers Container */}
      <div className="absolute inset-0">
        {positions.map((loc) => {
          const statusColors = getStatusColor(loc.status);
          const isSelected = selectedId === loc.id;
          const isHovered = hoveredId === loc.id;

          return (
            <div key={loc.id}>
              {/* Pulse animation for active trucks */}
              {loc.status === 'active' && (
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 animate-pulse"
                  style={{
                    left: `${(loc.pos.x / 400) * 100}%`,
                    top: `${(loc.pos.y / 400) * 100}%`,
                  }}
                >
                  <div
                    className={`h-6 w-6 rounded-full ${statusColors.bg} opacity-30`}
                  />
                </div>
              )}

              {/* Main marker */}
              <button
                onClick={() => onSelect?.(loc.id)}
                onMouseEnter={() => setHoveredId(loc.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
                  isSelected ? 'scale-150' : isHovered ? 'scale-125' : 'scale-100'
                } ${isSelected || isHovered ? 'z-10' : 'z-5'}`}
                style={{
                  left: `${(loc.pos.x / 400) * 100}%`,
                  top: `${(loc.pos.y / 400) * 100}%`,
                }}
                title={loc.name}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-lg transition-all ${statusColors.bg} ${statusColors.border}`}
                >
                  <Truck className="h-5 w-5 text-white" />
                </div>
              </button>

              {/* Hover Tooltip */}
              {isHovered && (
                <div
                  className="absolute top-full left-1/2 mt-2 -translate-x-1/2 z-20 whitespace-nowrap rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-xs shadow-lg pointer-events-none"
                  style={{
                    left: `${(loc.pos.x / 400) * 100}%`,
                    top: `${(loc.pos.y / 400) * 100}%`,
                  }}
                >
                  <p className="font-semibold text-white">{loc.name}</p>
                  {loc.registrationNumber && (
                    <p className="text-slate-400">{loc.registrationNumber}</p>
                  )}
                  {loc.driver && <p className="text-slate-400">{loc.driver}</p>}
                  {loc.speed !== undefined && (
                    <p className="text-cyan-400">{loc.speed.toFixed(0)} km/h</p>
                  )}
                  {loc.fuel !== undefined && (
                    <p className="text-green-400">{loc.fuel.toFixed(0)}% Fuel</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-20 flex gap-2">
        <button
          onClick={() => setZoom(Math.max(0.8, zoom - 0.1))}
          className="p-2 rounded-lg bg-slate-800 border border-slate-600 hover:bg-slate-700 transition-colors"
          title="Zoom out"
        >
          <ZoomOut className="h-4 w-4 text-slate-200" />
        </button>
        <button
          onClick={() => setZoom(Math.min(2, zoom + 0.1))}
          className="p-2 rounded-lg bg-slate-800 border border-slate-600 hover:bg-slate-700 transition-colors"
          title="Zoom in"
        >
          <ZoomIn className="h-4 w-4 text-slate-200" />
        </button>
        <button
          onClick={() => setZoom(1)}
          className="p-2 rounded-lg bg-slate-800 border border-slate-600 hover:bg-slate-700 transition-colors"
          title="Reset view"
        >
          <RotateCcw className="h-4 w-4 text-slate-200" />
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-20 rounded-lg border border-slate-700 bg-slate-900/95 p-4 text-sm backdrop-blur-sm">
        <p className="mb-3 font-semibold text-white">Fleet Status</p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span className="text-slate-300">Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="text-slate-300">Idle</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <span className="text-slate-300">Maintenance</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-slate-600" />
            <span className="text-slate-300">Offline</span>
          </div>
        </div>
      </div>
    </div>
  );
}

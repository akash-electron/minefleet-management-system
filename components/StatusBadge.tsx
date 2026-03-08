'use client';

import React from 'react';

interface StatusBadgeProps {
  status: string;
  type?: 'truck' | 'trip' | 'alert' | 'toll';
}

export function StatusBadge({ status, type = 'truck' }: StatusBadgeProps) {
  const getColors = () => {
    if (type === 'truck') {
      switch (status) {
        case 'active':
          return 'bg-green-900 text-green-200 border-green-700';
        case 'idle':
          return 'bg-yellow-900 text-yellow-200 border-yellow-700';
        case 'maintenance':
          return 'bg-blue-900 text-blue-200 border-blue-700';
        case 'offline':
          return 'bg-slate-700 text-slate-200 border-slate-600';
        default:
          return 'bg-slate-700 text-slate-200 border-slate-600';
      }
    } else if (type === 'trip') {
      switch (status) {
        case 'completed':
          return 'bg-green-900 text-green-200 border-green-700';
        case 'in-progress':
          return 'bg-blue-900 text-blue-200 border-blue-700';
        case 'scheduled':
          return 'bg-orange-900 text-orange-200 border-orange-700';
        default:
          return 'bg-slate-700 text-slate-200 border-slate-600';
      }
    } else if (type === 'alert') {
      switch (status) {
        case 'critical':
          return 'bg-red-900 text-red-200 border-red-700';
        case 'warning':
          return 'bg-yellow-900 text-yellow-200 border-yellow-700';
        case 'info':
          return 'bg-blue-900 text-blue-200 border-blue-700';
        default:
          return 'bg-slate-700 text-slate-200 border-slate-600';
      }
    } else if (type === 'toll') {
      switch (status) {
        case 'paid':
          return 'bg-green-900 text-green-200 border-green-700';
        case 'pending':
          return 'bg-yellow-900 text-yellow-200 border-yellow-700';
        case 'disputed':
          return 'bg-red-900 text-red-200 border-red-700';
        default:
          return 'bg-slate-700 text-slate-200 border-slate-600';
      }
    }

    return 'bg-slate-700 text-slate-200 border-slate-600';
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${getColors()}`}
    >
      {status}
    </span>
  );
}

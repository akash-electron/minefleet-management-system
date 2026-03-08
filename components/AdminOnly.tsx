'use client';

import React from 'react';
import { useAuth } from '@/lib/authContext';
import { AlertCircle } from 'lucide-react';

interface AdminOnlyProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function AdminOnly({ children, fallback }: AdminOnlyProps) {
  const { user } = useAuth();

  if (user?.role !== 'admin') {
    return (
      fallback || (
        <div className="flex items-center gap-3 p-4 rounded-lg border border-amber-700 bg-amber-900/30">
          <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-amber-400">Admin Access Required</p>
            <p className="text-xs text-amber-300">This feature is only available to administrators.</p>
          </div>
        </div>
      )
    );
  }

  return <>{children}</>;
}

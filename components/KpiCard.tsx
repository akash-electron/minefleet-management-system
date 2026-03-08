'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: number;
  icon?: React.ReactNode;
  bgColor?: string;
}

export function KpiCard({
  title,
  value,
  unit = '',
  trend,
  trendValue,
  icon,
  bgColor = 'bg-gradient-to-br from-slate-900 to-slate-800',
}: KpiCardProps) {
  return (
    <motion.div
      className={`${bgColor} rounded-lg p-3 sm:p-4 lg:p-6 text-white border border-slate-700 hover:border-orange-500/30 transition-colors`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.02, y: -4 }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-medium text-slate-400 truncate">{title}</p>
          <motion.div className="mt-2 flex items-baseline gap-1 flex-wrap">
            <motion.p
              className="text-lg sm:text-xl lg:text-3xl font-bold break-words"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {value}
            </motion.p>
            {unit && <span className="text-xs sm:text-sm text-slate-400">{unit}</span>}
          </motion.div>
        </div>
        {icon && (
          <motion.div
            className="flex-shrink-0 hidden sm:block"
            initial={{ opacity: 0, rotate: -20 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {icon}
          </motion.div>
        )}
      </div>
      {trend && trendValue !== undefined && (
        <motion.div
          className="mt-3 sm:mt-4 flex items-center gap-1"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          {trend === 'up' && <TrendingUp className="h-4 w-4 text-green-400" />}
          {trend === 'down' && <TrendingDown className="h-4 w-4 text-red-400" />}
          <span
            className={`text-xs sm:text-sm font-medium ${
              trend === 'up'
                ? 'text-green-400'
                : trend === 'down'
                  ? 'text-red-400'
                  : 'text-slate-400'
            }`}
          >
            {trend === 'up' ? '+' : trend === 'down' ? '-' : ''}
            {Math.abs(trendValue)}%
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}

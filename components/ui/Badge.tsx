import React from 'react';

interface BadgeProps {
  status: 'HEALTHY' | 'MODERATE_RISK' | 'HIGH_RISK';
  className?: string;
}

export function Badge({ status, className = '' }: BadgeProps) {
  const statusConfig = {
    HEALTHY: {
      label: 'Healthy',
      color: 'bg-green-100 text-green-800 border-green-300',
      icon: '🟢',
    },
    MODERATE_RISK: {
      label: 'Moderate Risk',
      color: 'bg-amber-100 text-amber-800 border-amber-300',
      icon: '🟠',
    },
    HIGH_RISK: {
      label: 'High Risk',
      color: 'bg-red-100 text-red-800 border-red-300',
      icon: '🔴',
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${config.color} ${className}`}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </span>
  );
}


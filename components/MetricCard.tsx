import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  className?: string;
}

export function MetricCard({
  title,
  value,
  subtitle,
  className = '',
}: MetricCardProps) {
  return (
    <div
      className={`bg-gray-50 rounded-lg border border-gray-200 p-4 ${className}`}
    >
      <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );
}


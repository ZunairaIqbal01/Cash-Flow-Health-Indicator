'use client';

import React from 'react';
import { Card } from './ui/Card';
import { MetricCard } from './MetricCard';
import { RiskBadge } from './RiskBadge';
import { HealthAssessment } from '@/lib/calculations';

interface ResultsSummaryProps {
  assessment: HealthAssessment;
  inputs: {
    openingCash: number;
    monthlyInflows: number;
    monthlyOutflows: number;
    fixedObligations?: number;
  };
}

export function ResultsSummary({ assessment, inputs }: ResultsSummaryProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatMonths = (value: number | null) => {
    if (value === null) return 'N/A';
    return `${value.toFixed(2)} months`;
  };

  return (
    <div className="space-y-6" id="results-summary">
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Cash Flow Health Assessment
          </h2>
          <RiskBadge status={assessment.status} />
        </div>

        <div className="mb-6">
          <p className="text-gray-700 text-lg leading-relaxed">
            {assessment.message}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <MetricCard
            title="Net Monthly Cash Flow"
            value={formatCurrency(assessment.metrics.netCashFlow)}
            subtitle={
              assessment.metrics.netCashFlow >= 0
                ? 'Cash surplus'
                : 'Cash burn'
            }
          />
          <MetricCard
            title="Liquidity Cushion Ratio"
            value={formatMonths(assessment.metrics.liquidityRatio)}
            subtitle="Months of expenses covered"
          />
          {assessment.metrics.cashRunway !== null && (
            <MetricCard
              title="Cash Runway"
              value={formatMonths(assessment.metrics.cashRunway)}
              subtitle="Months until cash exhaustion"
            />
          )}
        </div>

        <div className="border-t pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Input Summary
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Opening Cash</p>
              <p className="font-medium">{formatCurrency(inputs.openingCash)}</p>
            </div>
            <div>
              <p className="text-gray-600">Monthly Inflows</p>
              <p className="font-medium">
                {formatCurrency(inputs.monthlyInflows)}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Monthly Outflows</p>
              <p className="font-medium">
                {formatCurrency(inputs.monthlyOutflows)}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Fixed Obligations</p>
              <p className="font-medium">
                {inputs.fixedObligations
                  ? formatCurrency(inputs.fixedObligations)
                  : 'None'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t">
          <p className="text-xs text-gray-500">
            Assessment Date: {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </Card>
    </div>
  );
}


export interface CashFlowInputs {
  openingCash: number;
  monthlyInflows: number;
  monthlyOutflows: number;
  fixedObligations?: number;
}

export interface CashFlowMetrics {
  netCashFlow: number;
  liquidityRatio: number;
  cashRunway: number | null;
}

export type HealthStatus = 'HEALTHY' | 'MODERATE_RISK' | 'HIGH_RISK';

export interface HealthAssessment {
  status: HealthStatus;
  message: string;
  metrics: CashFlowMetrics;
}

/**
 * Calculate Net Monthly Cash Flow
 * Net Cash Flow = Inflows - Outflows
 */
export function calculateNetCashFlow(
  inflows: number,
  outflows: number,
  fixedObligations?: number
): number {
  const totalOutflows = outflows + (fixedObligations || 0);
  return inflows - totalOutflows;
}

/**
 * Calculate Cash Runway (months until cash exhaustion)
 * Runway = Opening Cash / |Net Cash Flow|
 * Only calculated if Net Cash Flow is negative
 */
export function calculateCashRunway(
  openingCash: number,
  netCashFlow: number
): number | null {
  if (netCashFlow >= 0) {
    return null;
  }
  return openingCash / Math.abs(netCashFlow);
}

/**
 * Calculate Liquidity Cushion Ratio (months of expenses covered)
 * Liquidity Ratio = Opening Cash / Monthly Outflows
 */
export function calculateLiquidityRatio(
  openingCash: number,
  monthlyOutflows: number,
  fixedObligations?: number
): number {
  const totalOutflows = monthlyOutflows + (fixedObligations || 0);
  if (totalOutflows === 0) {
    return Infinity;
  }
  return openingCash / totalOutflows;
}

/**
 * Calculate all cash flow metrics
 */
export function calculateMetrics(inputs: CashFlowInputs): CashFlowMetrics {
  const netCashFlow = calculateNetCashFlow(
    inputs.monthlyInflows,
    inputs.monthlyOutflows,
    inputs.fixedObligations
  );

  const liquidityRatio = calculateLiquidityRatio(
    inputs.openingCash,
    inputs.monthlyOutflows,
    inputs.fixedObligations
  );

  const cashRunway = calculateCashRunway(inputs.openingCash, netCashFlow);

  return {
    netCashFlow,
    liquidityRatio,
    cashRunway,
  };
}

/**
 * Classify cash flow health status
 * Implements the override rule: If Net Cash Flow is negative AND Cash Runway < 3 months → HIGH RISK
 */
export function classifyHealthStatus(metrics: CashFlowMetrics): HealthStatus {
  const { netCashFlow, liquidityRatio, cashRunway } = metrics;

  // Override Rule (CRITICAL): If Net Cash Flow is negative AND Cash Runway < 3 months → HIGH RISK
  if (netCashFlow < 0 && cashRunway !== null && cashRunway < 3) {
    return 'HIGH_RISK';
  }

  // HEALTHY: Net Cash Flow ≥ 0 AND Liquidity Ratio ≥ 3 months
  if (netCashFlow >= 0 && liquidityRatio >= 3) {
    return 'HEALTHY';
  }

  // HIGH RISK: Net Cash Flow negative AND Liquidity Ratio < 1 month
  if (netCashFlow < 0 && liquidityRatio < 1) {
    return 'HIGH_RISK';
  }

  // MODERATE RISK: Net Cash Flow slightly negative AND Liquidity Ratio between 1 and 3 months
  if (netCashFlow < 0 && liquidityRatio >= 1 && liquidityRatio < 3) {
    return 'MODERATE_RISK';
  }

  // Additional case: Positive cash flow but low liquidity buffer
  if (netCashFlow >= 0 && liquidityRatio < 3) {
    return 'MODERATE_RISK';
  }

  // Default fallback
  return 'MODERATE_RISK';
}

/**
 * Get user-facing message for health status
 */
export function getHealthMessage(status: HealthStatus): string {
  switch (status) {
    case 'HEALTHY':
      return 'The entity demonstrates healthy cash flow sustainability and adequate liquidity buffers.';
    case 'MODERATE_RISK':
      return 'Moderate liquidity risk identified. Active cash flow monitoring and planning are recommended.';
    case 'HIGH_RISK':
      return 'High liquidity risk detected. Immediate corrective action is required to avoid cash shortfall.';
  }
}

/**
 * Complete health assessment
 */
export function assessCashFlowHealth(inputs: CashFlowInputs): HealthAssessment {
  const metrics = calculateMetrics(inputs);
  const status = classifyHealthStatus(metrics);
  const message = getHealthMessage(status);

  return {
    status,
    message,
    metrics,
  };
}


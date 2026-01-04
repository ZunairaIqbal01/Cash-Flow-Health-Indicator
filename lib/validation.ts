export interface ValidationError {
  field: string;
  message: string;
}

export interface CashFlowFormData {
  openingCash: string;
  monthlyInflows: string;
  monthlyOutflows: string;
  fixedObligations: string;
}

/**
 * Validate cash flow form inputs
 */
export function validateInputs(
  formData: CashFlowFormData
): ValidationError[] {
  const errors: ValidationError[] = [];

  // Required fields validation
  if (!formData.openingCash.trim()) {
    errors.push({
      field: 'openingCash',
      message: 'Opening cash balance is required',
    });
  }

  if (!formData.monthlyInflows.trim()) {
    errors.push({
      field: 'monthlyInflows',
      message: 'Average monthly cash inflows is required',
    });
  }

  if (!formData.monthlyOutflows.trim()) {
    errors.push({
      field: 'monthlyOutflows',
      message: 'Average monthly cash outflows is required',
    });
  }

  // Numeric validation
  const openingCash = parseFloat(formData.openingCash);
  const monthlyInflows = parseFloat(formData.monthlyInflows);
  const monthlyOutflows = parseFloat(formData.monthlyOutflows);
  const fixedObligations = formData.fixedObligations.trim()
    ? parseFloat(formData.fixedObligations)
    : 0;

  if (isNaN(openingCash) || openingCash < 0) {
    errors.push({
      field: 'openingCash',
      message: 'Opening cash balance must be a non-negative number',
    });
  }

  if (isNaN(monthlyInflows) || monthlyInflows < 0) {
    errors.push({
      field: 'monthlyInflows',
      message: 'Monthly inflows must be a non-negative number',
    });
  }

  if (isNaN(monthlyOutflows) || monthlyOutflows <= 0) {
    errors.push({
      field: 'monthlyOutflows',
      message: 'Monthly outflows must be greater than zero',
    });
  }

  if (
    formData.fixedObligations.trim() &&
    (isNaN(fixedObligations) || fixedObligations < 0)
  ) {
    errors.push({
      field: 'fixedObligations',
      message: 'Fixed obligations must be a non-negative number',
    });
  }

  return errors;
}


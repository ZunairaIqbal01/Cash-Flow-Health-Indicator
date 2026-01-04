'use client';

import React, { useState } from 'react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { CashFlowFormData, validateInputs } from '@/lib/validation';
import { CashFlowInputs } from '@/lib/calculations';

interface CashFlowFormProps {
  onSubmit: (inputs: CashFlowInputs) => void;
}

export function CashFlowForm({ onSubmit }: CashFlowFormProps) {
  const [formData, setFormData] = useState<CashFlowFormData>({
    openingCash: '',
    monthlyInflows: '',
    monthlyOutflows: '',
    fixedObligations: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof CashFlowFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateInputs(formData);
    
    if (validationErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      validationErrors.forEach((error) => {
        errorMap[error.field] = error.message;
      });
      setErrors(errorMap);
      return;
    }

    const inputs: CashFlowInputs = {
      openingCash: parseFloat(formData.openingCash),
      monthlyInflows: parseFloat(formData.monthlyInflows),
      monthlyOutflows: parseFloat(formData.monthlyOutflows),
      fixedObligations: formData.fixedObligations.trim()
        ? parseFloat(formData.fixedObligations)
        : undefined,
    };

    onSubmit(inputs);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Opening Cash Balance"
        type="number"
        step="0.01"
        min="0"
        placeholder="0.00"
        value={formData.openingCash}
        onChange={(e) => handleChange('openingCash', e.target.value)}
        error={errors.openingCash}
        required
      />

      <Input
        label="Average Monthly Cash Inflows"
        type="number"
        step="0.01"
        min="0"
        placeholder="0.00"
        value={formData.monthlyInflows}
        onChange={(e) => handleChange('monthlyInflows', e.target.value)}
        error={errors.monthlyInflows}
        required
      />

      <Input
        label="Average Monthly Cash Outflows"
        type="number"
        step="0.01"
        min="0.01"
        placeholder="0.00"
        value={formData.monthlyOutflows}
        onChange={(e) => handleChange('monthlyOutflows', e.target.value)}
        error={errors.monthlyOutflows}
        required
      />

      <Input
        label="Fixed Cash Obligations / Debt Payments (Optional)"
        type="number"
        step="0.01"
        min="0"
        placeholder="0.00"
        value={formData.fixedObligations}
        onChange={(e) => handleChange('fixedObligations', e.target.value)}
        error={errors.fixedObligations}
      />

      <Button type="submit" className="w-full">
        Calculate Cash Flow Health
      </Button>
    </form>
  );
}


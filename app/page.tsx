'use client';

import React, { useState } from 'react';
import { CashFlowForm } from '@/components/CashFlowForm';
import { ResultsSummary } from '@/components/ResultsSummary';
import { PdfExportButton } from '@/components/PdfExportButton';
import { Card } from '@/components/ui/Card';
import {
  assessCashFlowHealth,
  CashFlowInputs,
  HealthAssessment,
} from '@/lib/calculations';

export default function Home() {
  const [assessment, setAssessment] = useState<HealthAssessment | null>(null);
  const [inputs, setInputs] = useState<CashFlowInputs | null>(null);

  const handleFormSubmit = (formInputs: CashFlowInputs) => {
    const result = assessCashFlowHealth(formInputs);
    setAssessment(result);
    setInputs(formInputs);
    // Scroll to results
    setTimeout(() => {
      const resultsElement = document.getElementById('results-summary');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleReset = () => {
    setAssessment(null);
    setInputs(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Cash Flow Health Indicator
          </h1>
          <p className="text-gray-600 mt-2">
            Evaluate your business's short-term liquidity and cash sustainability
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Print-only title at top */}
        {assessment && inputs && (
          <div className="print-title hidden print:block">
            <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">
              Cash Flow Health Indicator
            </h1>
          </div>
        )}
        <div className="space-y-8">
          {/* Form Section */}
          <Card title="Enter Your Cash Flow Information" className="no-print-form">
            <CashFlowForm onSubmit={handleFormSubmit} />
          </Card>

          {/* Results Section */}
          {assessment && inputs && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <PdfExportButton />
              </div>
              <ResultsSummary assessment={assessment} inputs={inputs} />
              <div className="flex justify-center no-print">
                <button
                  onClick={handleReset}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Calculate Another Assessment
                </button>
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <Card className="bg-amber-50 border-amber-200 no-print">
            <p className="text-sm text-gray-700">
              <strong>Disclaimer:</strong> This tool provides an indicative
              liquidity assessment and does not replace professional financial
              advice. The calculations are based on the inputs provided and
              should be used as a guide for cash flow monitoring purposes only.
            </p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <p className="text-sm text-gray-500 text-center">
            Cash Flow Health Indicator Tool - NIW-aligned Financial Assessment
          </p>
        </div>
      </footer>
    </div>
  );
}


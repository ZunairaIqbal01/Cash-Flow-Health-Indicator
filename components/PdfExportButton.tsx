'use client';

import React from 'react';
import { Button } from './ui/Button';

export function PdfExportButton() {
  const handleExport = () => {
    // Use browser's print-to-PDF functionality
    window.print();
  };

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      className="w-full md:w-auto no-print"
    >
      Export to PDF
    </Button>
  );
}


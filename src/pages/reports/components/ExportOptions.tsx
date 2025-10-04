
import React, { useState } from 'react';
import { Button } from '../../../components/base/Button';

interface ExportOptionsProps {
  selectedReport: string;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const ExportOptions: React.FC<ExportOptionsProps> = ({ selectedReport, dateRange }) => {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const exportOptions = [
    {
      format: 'PDF',
      icon: 'ri-file-pdf-line',
      description: 'Formatted report with charts',
      color: 'text-red-600'
    },
    {
      format: 'Excel',
      icon: 'ri-file-excel-line',
      description: 'Spreadsheet with raw data',
      color: 'text-green-600'
    },
    {
      format: 'CSV',
      icon: 'ri-file-text-line',
      description: 'Comma-separated values',
      color: 'text-blue-600'
    }
  ];

  const handleExport = async (format: string) => {
    setIsExporting(true);
    setShowExportMenu(false);
    
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
      // Show success message or download file
      alert(`${format} report exported successfully!`);
    }, 2000);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setShowExportMenu(!showExportMenu)}
        disabled={isExporting}
        className="whitespace-nowrap"
      >
        {isExporting ? (
          <>
            <i className="ri-loader-4-line animate-spin mr-2"></i>
            Exporting...
          </>
        ) : (
          <>
            <i className="ri-download-line mr-2"></i>
            Export Report
            <i className="ri-arrow-down-s-line ml-1"></i>
          </>
        )}
      </Button>

      {showExportMenu && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900">Export Options</h4>
            <p className="text-sm text-gray-600 mt-1">
              {selectedReport.charAt(0).toUpperCase() + selectedReport.slice(1)} Report
            </p>
          </div>
          
          <div className="p-2">
            {exportOptions.map((option) => (
              <button
                key={option.format}
                onClick={() => handleExport(option.format)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <i className={`${option.icon} text-xl ${option.color}`}></i>
                <div>
                  <p className="font-medium text-gray-900">{option.format}</p>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </div>
              </button>
            ))}
          </div>
          
          <div className="p-3 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <p className="text-xs text-gray-600">
              Date range: {dateRange.startDate} to {dateRange.endDate}
            </p>
          </div>
        </div>
      )}

      {/* Overlay to close menu */}
      {showExportMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowExportMenu(false)}
        ></div>
      )}
    </div>
  );
};

export default ExportOptions;

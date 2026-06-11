import React, { useState } from 'react';
import UploadZone from './components/UploadZone';
import ResultsDisplay from './components/ResultsDisplay';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import CostBreakdown from './components/CostBreakdown';
import { Activity, DollarSign, FileText, BarChart3 } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const [processingResult, setProcessingResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const tabs = [
    { id: 'upload', label: 'Upload Voice Note', icon: FileText },
    { id: 'results', label: 'Results', icon: Activity, disabled: !processingResult },
    { id: 'cost', label: 'Cost Analysis', icon: DollarSign, disabled: !processingResult },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">BRAHMO Medical Pipeline</h1>
              <p className="text-gray-600 mt-1">AI-powered clinical voice note processing</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Patent-Pending System</div>
              <div className="text-xs text-gray-400">USPTO #74841377</div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => !tab.disabled && setActiveTab(tab.id)}
                className={`
                  group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm
                  ${activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : tab.disabled
                      ? 'border-transparent text-gray-400 cursor-not-allowed'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <tab.icon className={`mr-2 h-5 w-5 ${activeTab === tab.id ? 'text-blue-500' : ''}`} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'upload' && (
          <UploadZone 
            onProcessingStart={() => setLoading(true)}
            onProcessingComplete={(result) => {
              setProcessingResult(result);
              setLoading(false);
              setActiveTab('results');
            }}
            loading={loading}
          />
        )}
        
        {activeTab === 'results' && processingResult && (
          <ResultsDisplay result={processingResult} />
        )}
        
        {activeTab === 'cost' && processingResult && (
          <CostBreakdown costAnalysis={processingResult.costAnalysis} />
        )}
        
        {activeTab === 'analytics' && (
          <AnalyticsDashboard />
        )}
      </main>
    </div>
  );
}

export default App;
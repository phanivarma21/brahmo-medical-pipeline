import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Loader2, TrendingUp, Clock, CheckCircle, DollarSign, FileText, Activity } from 'lucide-react';

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalytics();
    
    // Refresh every 10 seconds
    const interval = setInterval(fetchAnalytics, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/analytics');
      if (response.data.success) {
        setAnalytics(response.data.analytics);
        setError(null);
      } else {
        setError('Failed to load analytics');
      }
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
      setError('Could not connect to server');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-red-900">Error Loading Analytics</h3>
        <p className="text-red-700 mt-2">{error}</p>
        <button 
          onClick={fetchAnalytics}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!analytics || analytics.totalProcessed === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">No Analytics Data Yet</h3>
        <p className="text-gray-500 mt-2">Process some voice notes to see analytics and insights</p>
        <div className="mt-6 bg-blue-50 rounded-lg p-4 inline-block">
          <p className="text-sm text-blue-800">
            💡 Tip: Upload a voice note using the "Upload Voice Note" tab
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Processed</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.totalProcessed}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Average Cost per Note</p>
              <p className="text-2xl font-bold text-gray-900">${analytics.averageCost.toFixed(4)}</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Cost</p>
              <p className="text-2xl font-bold text-gray-900">${analytics.totalCost.toFixed(4)}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Est. Monthly Cost</p>
              <p className="text-2xl font-bold text-gray-900">${(analytics.averageCost * 1000).toFixed(2)}</p>
            </div>
            <Activity className="h-8 w-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Cost Distribution */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Cost Distribution Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              ${analytics.costDistribution.transcription.toFixed(4)}
            </div>
            <div className="text-sm text-blue-700 mt-1">Transcription</div>
            <div className="text-xs text-blue-600 mt-1">
              {((analytics.costDistribution.transcription / analytics.totalCost) * 100).toFixed(1)}% of total
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              ${analytics.costDistribution.llm.toFixed(4)}
            </div>
            <div className="text-sm text-purple-700 mt-1">LLM Processing</div>
            <div className="text-xs text-purple-600 mt-1">
              {((analytics.costDistribution.llm / analytics.totalCost) * 100).toFixed(1)}% of total
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              ${analytics.costDistribution.fixed.toFixed(4)}
            </div>
            <div className="text-sm text-green-700 mt-1">Fixed Costs (NER + Context)</div>
            <div className="text-xs text-green-600 mt-1">
              {((analytics.costDistribution.fixed / analytics.totalCost) * 100).toFixed(1)}% of total
            </div>
          </div>
        </div>
      </div>

      {/* Optimization Report */}
      {analytics.optimizationReport && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Optimization Recommendations</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Average Cost per Note</p>
              <p className="text-xl font-bold text-gray-900">
                ${analytics.optimizationReport.averageCostPerNote.toFixed(4)}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Break-even Point</p>
              <p className="text-xl font-bold text-gray-900">
                {analytics.optimizationReport.breakEvenPoint.notesRequiredForROI.toLocaleString()} notes
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Monthly savings: ${analytics.optimizationReport.breakEvenPoint.monthlySavings.toFixed(2)}
              </p>
            </div>
          </div>

          <h4 className="font-medium text-gray-900 mb-3">Recommendations</h4>
          <div className="space-y-3">
            {analytics.optimizationReport.recommendations.map((rec, idx) => (
              <div key={idx} className="bg-blue-50 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h5 className="font-medium text-blue-900">{rec.area}</h5>
                    <p className="text-sm text-blue-700 mt-1">{rec.suggestion}</p>
                  </div>
                  <span className="ml-4 text-sm bg-blue-200 text-blue-800 px-2 py-1 rounded whitespace-nowrap">
                    Save {rec.estimatedSavings}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-800">Annual Savings Potential</h4>
                <p className="text-sm text-green-700 mt-1">
                  By implementing these optimizations, you could save approximately 
                  <strong> ${analytics.optimizationReport.breakEvenPoint.annualSavings.toFixed(2)} per year</strong>
                  based on 1,000 notes per month.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// AlertCircle component for error display
const AlertCircle = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default AnalyticsDashboard;
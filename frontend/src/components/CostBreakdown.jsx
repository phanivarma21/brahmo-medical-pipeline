import React from 'react';
import { DollarSign, TrendingUp, AlertCircle, PieChart } from 'lucide-react';
import { PieChart as RePieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const CostBreakdown = ({ costAnalysis }) => {
  const pieData = [
    { name: 'Transcription', value: costAnalysis.transcription, color: '#3B82F6' },
    { name: 'LLM Processing', value: costAnalysis.llmProcessing, color: '#8B5CF6' },
    { name: 'NER (Fixed)', value: costAnalysis.ner, color: '#10B981' },
    { name: 'Context Assembly', value: costAnalysis.contextAssembly, color: '#F59E0B' }
  ];

  const formatCurrency = (amount) => {
    return `$${amount.toFixed(4)}`;
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Cost</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(costAnalysis.total)}</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-500" />
          </div>
          <p className="text-xs text-gray-500 mt-2">per voice note processed</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Estimated Annual Cost</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(costAnalysis.estimatedAnnual)}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-500" />
          </div>
          <p className="text-xs text-gray-500 mt-2">based on 1,000 notes/month</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Cost Per Minute</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(costAnalysis.total / 0.75)}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-yellow-500" />
          </div>
          <p className="text-xs text-gray-500 mt-2">based on avg 45s recording</p>
        </div>
      </div>

      {/* Cost Distribution Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-2 mb-6">
          <PieChart className="h-5 w-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Cost Distribution</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
              </RePieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-3">
            {pieData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900">{formatCurrency(item.value)}</div>
                  <div className="text-xs text-gray-500">
                    {((item.value / costAnalysis.total) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Optimization Recommendations */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Optimization Recommendations</h3>
        <div className="space-y-3">
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-1">Model Selection Strategy</h4>
            <p className="text-sm text-blue-700">
              Use GPT-3.5-turbo for routine cases ($0.002/note) and GPT-4 only for complex clinical scenarios ($0.03/note).
              Estimated savings: 40-60%
            </p>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="font-medium text-green-900 mb-1">Batch Processing</h4>
            <p className="text-sm text-green-700">
              Implement batch processing for non-urgent voice notes to reduce API call overhead.
              Estimated savings: 20-30%
            </p>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="font-medium text-purple-900 mb-1">Context Caching</h4>
            <p className="text-sm text-purple-700">
              Cache patient context and common medical entity extractions.
              Estimated savings: 15-25%
            </p>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-800">Break-even Analysis</h4>
                <p className="text-sm text-yellow-700 mt-1">
                  With optimization implementation cost of $5,000, break-even achieved after processing ~8,333 notes.
                  Annual savings potential: $2,400 with 1,000 notes/month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostBreakdown;
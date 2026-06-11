import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Activity, Pill, Stethoscope, FileText, ChevronDown, ChevronUp } from 'lucide-react';

const ResultsDisplay = ({ result }) => {
  const [expandedSections, setExpandedSections] = useState({
    transcription: true,
    entities: true,
    clinical: true,
    llm: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const getUrgencyColor = (urgency) => {
    switch(urgency) {
      case 'EMERGENCY': return 'bg-red-100 text-red-800 border-red-200';
      case 'URGENT': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const SectionHeader = ({ title, icon: Icon, section, badge }) => (
    <button
      onClick={() => toggleSection(section)}
      className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
    >
      <div className="flex items-center space-x-3">
        <Icon className="h-5 w-5 text-gray-600" />
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {badge && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{badge}</span>}
      </div>
      {expandedSections[section] ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header with processing info */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Processing Results</h2>
            <p className="text-sm text-gray-500 mt-1">ID: {result.processingId}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Processing Time</div>
            <div className="font-medium">{result.processingTime}</div>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-3">
            <div className="text-xs text-green-600">Status</div>
            <div className="font-medium text-green-900">Completed Successfully</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="text-xs text-blue-600">Confidence</div>
            <div className="font-medium text-blue-900">{(result.transcription.confidence * 100).toFixed(1)}%</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <div className="text-xs text-purple-600">Urgency Level</div>
            <div className={`font-medium inline-block px-2 py-0.5 rounded ${getUrgencyColor(result.clinicalAnalysis.urgencyLevel)}`}>
              {result.clinicalAnalysis.urgencyLevel}
            </div>
          </div>
        </div>
      </div>

      {/* Transcription Section */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <SectionHeader title="Transcription" icon={FileText} section="transcription" />
        {expandedSections.transcription && (
          <div className="p-4 border-t">
            <p className="text-gray-700 leading-relaxed">{result.transcription.text}</p>
            {result.transcription.simulated && (
              <div className="mt-3 bg-blue-50 rounded p-2 text-xs text-blue-700">
                ⚡ Simulated transcription (no API key detected)
              </div>
            )}
          </div>
        )}
      </div>

      {/* Medical Entities Section */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <SectionHeader title="Medical Entities Extracted" icon={Stethoscope} section="entities" />
        {expandedSections.entities && (
          <div className="p-4 border-t space-y-4">
            {result.entities.medications.length > 0 && (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Pill className="h-4 w-4 text-blue-600" />
                  <h4 className="font-medium text-gray-900">Medications</h4>
                </div>
                <div className="space-y-1">
                  {result.entities.medications.map((med, idx) => (
                    <div key={idx} className="text-sm bg-gray-50 rounded p-2">
                      <span className="font-medium">{med.name}</span>
                      {med.dosage && <span className="text-gray-600 ml-2">{med.dosage}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {result.entities.conditions.length > 0 && (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Activity className="h-4 w-4 text-red-600" />
                  <h4 className="font-medium text-gray-900">Conditions</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.entities.conditions.map((cond, idx) => (
                    <span key={idx} className="text-sm bg-red-50 text-red-700 px-3 py-1 rounded-full">
                      {cond.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {result.entities.vitalSigns.length > 0 && (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Activity className="h-4 w-4 text-green-600" />
                  <h4 className="font-medium text-gray-900">Vital Signs</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {result.entities.vitalSigns.map((vital, idx) => (
                    <div key={idx} className="text-sm bg-gray-50 rounded p-2">
                      <span className="font-medium">{vital.type}:</span> {vital.value}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Clinical Analysis Section */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <SectionHeader title="Clinical Analysis" icon={Activity} section="clinical" />
        {expandedSections.clinical && (
          <div className="p-4 border-t space-y-4">
            {result.clinicalAnalysis.clinicalFindings.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Key Findings</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  {result.clinicalAnalysis.clinicalFindings.map((finding, idx) => (
                    <li key={idx}>{finding}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {result.clinicalAnalysis.recommendations.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Recommendations</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  {result.clinicalAnalysis.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {result.clinicalAnalysis.missingInfo.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Missing Information</h4>
                <div className="flex flex-wrap gap-2">
                  {result.clinicalAnalysis.missingInfo.map((info, idx) => (
                    <span key={idx} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                      {info}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* LLM Output Section */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <SectionHeader title="LLM Clinical Processing" icon={Activity} section="llm" badge={result.llmOutput.model} />
        {expandedSections.llm && (
          <div className="p-4 border-t">
            <div className="prose prose-sm max-w-none">
              <div className="whitespace-pre-wrap text-gray-700">
                {result.llmOutput.content}
              </div>
            </div>
            
            {result.context.alerts.length > 0 && (
              <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-red-800">Critical Alerts</h4>
                    {result.context.alerts.map((alert, idx) => (
                      <div key={idx} className="text-sm text-red-700 mt-1">
                        <strong>{alert.type}:</strong> {alert.message}
                        <div className="text-xs mt-1">Action: {alert.action}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {result.context.interactions.length > 0 && (
              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <h4 className="font-medium text-yellow-800">Drug Interactions</h4>
                {result.context.interactions.map((interaction, idx) => (
                  <div key={idx} className="text-sm text-yellow-700 mt-1">
                    <strong>{interaction.severity}:</strong> {interaction.description}
                    <div className="text-xs mt-1">Recommendation: {interaction.recommendation}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;
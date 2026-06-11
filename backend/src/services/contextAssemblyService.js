class ContextAssemblyService {
    constructor() {
        // Simulated patient context database
        this.patientContext = new Map();
        this.medicalKnowledgeBase = this.loadMedicalKnowledge();
    }

    loadMedicalKnowledge() {
        return {
            medications: {
                'lisinopril': { class: 'ACE inhibitor', indications: ['hypertension', 'heart failure'], warnings: ['angioedema', 'hyperkalemia'] },
                'metformin': { class: 'Biguanide', indications: ['type 2 diabetes'], warnings: ['lactic acidosis', 'renal impairment'] },
                'sertraline': { class: 'SSRI', indications: ['depression', 'anxiety'], warnings: ['serotonin syndrome', 'suicidal ideation'] },
                'aspirin': { class: 'NSAID/Antiplatelet', indications: ['pain', 'fever', 'MI prevention'], warnings: ['bleeding', 'Reye syndrome'] }
            },
            conditions: {
                'hypertension': { treatment: ['lifestyle modification', 'ACE inhibitors', 'ARBs'], monitoring: ['BP weekly'] },
                'diabetes': { treatment: ['metformin', 'insulin', 'dietary management'], monitoring: ['HbA1c quarterly'] }
            }
        };
    }

    async assembleContext(transcript, entities, clinicalAnalysis) {
        const context = {
            patientContext: await this.getPatientContext(entities),
            clinicalGuidelines: this.getClinicalGuidelines(entities),
            drugInteractions: this.checkDrugInteractions(entities.medications),
            alertsAndWarnings: this.generateAlerts(transcript, entities, clinicalAnalysis),
            structuredPrompt: this.createStructuredPrompt(transcript, entities, clinicalAnalysis),
            assembledAt: new Date().toISOString(),
            contextVersion: "1.0.0"
        };

        return context;
    }

    async getPatientContext(entities) {
        // Simulate retrieving patient history
        const patientId = entities.patientId || 'UNKNOWN';
        
        if (!this.patientContext.has(patientId)) {
            // Initialize with default context
            this.patientContext.set(patientId, {
                demographics: { age: 'unknown', gender: 'unknown' },
                medicalHistory: [],
            });
        }
        
        return this.patientContext.get(patientId);
    }

    getClinicalGuidelines(entities) {
        const guidelines = [];
        
        for (const condition of entities.conditions) {
            const conditionInfo = this.medicalKnowledgeBase.conditions[condition.name.toLowerCase()];
            if (conditionInfo) {
                guidelines.push({
                    condition: condition.name,
                    recommendations: conditionInfo.treatment,
                    monitoring: conditionInfo.monitoring
                });
            }
        }
        
        return guidelines;
    }

    checkDrugInteractions(medications) {
        const interactions = [];
        
        // Check for known interactions
        const drugNames = medications.map(m => m.name.toLowerCase());
        
        if (drugNames.includes('lisinopril') && drugNames.includes('aspirin')) {
            interactions.push({
                severity: 'MODERATE',
                drugs: ['lisinopril', 'aspirin'],
                description: 'Potential reduced antihypertensive effect',
                recommendation: 'Monitor BP more frequently'
            });
        }
        
        return interactions;
    }

    generateAlerts(transcript, entities, analysis) {
        const alerts = [];
        
        if (analysis.urgencyLevel === 'EMERGENCY') {
            alerts.push({
                type: 'CRITICAL',
                message: 'Emergency situation detected. Immediate attention required.',
                action: 'Page attending physician stat'
            });
        }
        
        // Check for medication allergies (simulated)
        const meds = entities.medications.map(m => m.name);
        if (meds.includes('penicillin')) {
            alerts.push({
                type: 'WARNING',
                message: 'Verify penicillin allergy status before administering',
                action: 'Check patient allergy history'
            });
        }
        
        return alerts;
    }

    createStructuredPrompt(transcript, entities, analysis) {
        // This simulates the patent-pending context injection
        const prompt = `
CLINICAL CONTEXT INJECTION [Patent #74841377]
==============================================

PATIENT PRESENTATION:
${transcript}

STRUCTURED MEDICAL DATA:
- Diagnoses/Conditions: ${entities.conditions.map(c => c.name).join(', ') || 'None documented'}
- Active Medications: ${entities.medications.map(m => `${m.name} ${m.dosage || ''}`).join(', ') || 'None documented'}
- Vital Signs: ${entities.vitalSigns.map(v => `${v.type}: ${v.value}`).join(', ') || 'Not recorded'}
- Recent Procedures: ${entities.procedures.map(p => p.name).join(', ') || 'None documented'}

CLINICAL ANALYSIS:
- Urgency Level: ${analysis.urgencyLevel}
- Key Findings: ${analysis.clinicalFindings.join('; ')}
- Missing Information: ${analysis.missingInfo.join(', ')}

RECOMMENDATIONS:
${analysis.recommendations.map(r => `- ${r}`).join('\n')}

CONTEXT ASSEMBLY COMPLETE - AI SESSION READY
=============================================
        `;
        
        return prompt;
    }

    // Method to update patient context with new information
    updatePatientContext(patientId, newInfo) {
        if (this.patientContext.has(patientId)) {
            const context = this.patientContext.get(patientId);
            Object.assign(context, newInfo);
            this.patientContext.set(patientId, context);
        }
    }
}

module.exports = new ContextAssemblyService();
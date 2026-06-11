class MedicalNERService {
    constructor() {
        // Medical entities patterns
        this.medicalPatterns = {
            medications: /([A-Z][a-z]+)(?:\s+(\d+(?:\.\d+)?)\s*(mg|g|mcg|ml))?/g,
            conditions: /(hypertension|diabetes|chest pain|fever|infection|depression|anxiety|COPD|asthma|CHF)/gi,
            vitalSigns: /(BP|HR|RR|Temp|SpO2):?\s*(\d+(?:\/\d+)?|\d+(?:\.\d+)?)/gi,
            labValues: /(WBC|RBC|Hb|Hct|PLT|Na|K|Cr|BUN|Glucose):?\s*(\d+(?:\.\d+)?)/gi,
            procedures: /(ECG|EKG|MRI|CT|X-ray|ultrasound|appendectomy|surgery)/gi
        };
    }

    extractEntities(text) {
        const entities = {
            medications: [],
            conditions: [],
            vitalSigns: [],
            labValues: [],
            procedures: [],
            temporal: []
        };

        // Extract medications
        let match;
        while ((match = this.medicalPatterns.medications.exec(text)) !== null) {
            entities.medications.push({
                name: match[1],
                dosage: match[2] ? `${match[2]}${match[3]}` : null,
                confidence: 0.85
            });
        }

        // Extract conditions
        while ((match = this.medicalPatterns.conditions.exec(text)) !== null) {
            entities.conditions.push({
                name: match[1],
                confidence: 0.9
            });
        }

        // Extract vital signs
        while ((match = this.medicalPatterns.vitalSigns.exec(text)) !== null) {
            entities.vitalSigns.push({
                type: match[1],
                value: match[2],
                confidence: 0.95
            });
        }

        // Extract lab values
        while ((match = this.medicalPatterns.labValues.exec(text)) !== null) {
            entities.labValues.push({
                test: match[1],
                value: match[2],
                confidence: 0.88
            });
        }

        // Extract procedures
        while ((match = this.medicalPatterns.procedures.exec(text)) !== null) {
            entities.procedures.push({
                name: match[1],
                confidence: 0.92
            });
        }

        return entities;
    }

    // Advanced NER with context understanding
    async analyzeClinicalContext(text, entities) {
        const analysis = {
            urgencyLevel: this.determineUrgency(text, entities),
            clinicalFindings: this.extractFindings(text, entities),
            recommendations: this.generateRecommendations(entities),
            missingInfo: this.identifyMissingInfo(entities),
            confidence: 0.85
        };

        return analysis;
    }

    determineUrgency(text, entities) {
        const urgentKeywords = ['stat', 'emergency', 'immediate', 'severe', 'acute', 'chest pain', 'stroke'];
        const hasUrgent = urgentKeywords.some(keyword => text.toLowerCase().includes(keyword));
        
        if (hasUrgent) return 'EMERGENCY';
        if (entities.vitalSigns.some(v => this.isAbnormalVital(v))) return 'URGENT';
        return 'ROUTINE';
    }

    isAbnormalVital(vital) {
        const abnormalRanges = {
            'BP': (val) => {
                const systolic = parseInt(val.split('/')[0]);
                return systolic > 140 || systolic < 90;
            },
            'HR': (val) => {
                const hr = parseInt(val);
                return hr > 100 || hr < 60;
            },
            'Temp': (val) => {
                const temp = parseFloat(val);
                return temp > 100.4 || temp < 97;
            }
        };
        
        if (abnormalRanges[vital.type]) {
            return abnormalRanges[vital.type](vital.value);
        }
        return false;
    }

    extractFindings(text, entities) {
        const findings = [];
        
        if (entities.conditions.length > 0) {
            findings.push(`Active conditions: ${entities.conditions.map(c => c.name).join(', ')}`);
        }
        
        if (entities.vitalSigns.length > 0) {
            const abnormal = entities.vitalSigns.filter(v => this.isAbnormalVital(v));
            if (abnormal.length > 0) {
                findings.push(`Abnormal vitals: ${abnormal.map(v => `${v.type} ${v.value}`).join(', ')}`);
            }
        }
        
        return findings;
    }

    generateRecommendations(entities) {
        const recommendations = [];
        
        if (entities.medications.length === 0 && entities.conditions.length > 0) {
            recommendations.push("Consider medication reconciliation");
        }
        
        if (entities.labValues.length < 3) {
            recommendations.push("Consider ordering comprehensive metabolic panel");
        }
        
        return recommendations;
    }

    identifyMissingInfo(entities) {
        const missing = [];
        if (entities.medications.length === 0) missing.push("Medication history");
        if (entities.vitalSigns.length === 0) missing.push("Vital signs");
        if (entities.conditions.length === 0) missing.push("Diagnosis/conditions");
        return missing;
    }
}

module.exports = new MedicalNERService();
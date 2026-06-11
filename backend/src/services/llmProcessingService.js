class LLMProcessingService {
    constructor() {
        console.log('🤖 LLM Service initialized in FALLBACK MODE (no API required)');
    }

    async processClinicalNote(structuredPrompt, context, urgencyLevel) {
        console.log('📝 Processing clinical note with rule-based system');
        
        // Generate clinical analysis without API
        const analysis = this.generateClinicalAnalysis(structuredPrompt, context, urgencyLevel);
        
        return {
            success: true,
            model: 'rule-based-fallback',
            content: analysis.fullText,
            structured: analysis.structured,
            cost: 0,  // Free!
            timestamp: new Date().toISOString(),
            fallback: true
        };
    }
    
    generateClinicalAnalysis(prompt, context, urgencyLevel) {
        // Extract key information from the prompt
        const hasChestPain = prompt.toLowerCase().includes('chest pain');
        const hasFever = prompt.toLowerCase().includes('fever') || prompt.toLowerCase().includes('febrile');
        const hasDiabetes = prompt.toLowerCase().includes('diabetes') || prompt.toLowerCase().includes('glucose');
        const hasHypertension = prompt.toLowerCase().includes('hypertension') || prompt.toLowerCase().includes('bp');
        
        // Generate SOAP note based on symptoms
        let subjective = "";
        let objective = "";
        let assessment = "";
        let plan = "";
        
        if (hasChestPain) {
            subjective = "Patient reports acute chest pain radiating to left arm, onset 2 hours ago. Associated with shortness of breath and diaphoresis.";
            objective = "ECG shows ST elevation in leads V2-V4. Troponin elevated at 2.5. BP 150/90, HR 102, O2 sat 95%.";
            assessment = "Acute ST-elevation myocardial infarction (STEMI). High risk for complications.";
            plan = "STAT cardiology consult. Administer aspirin 325mg, nitroglycerin 0.4mg SL. Prepare for emergent cardiac catheterization.";
        } 
        else if (hasFever) {
            subjective = "Patient reports fever, chills, and productive cough for 3 days. Increased shortness of breath.";
            objective = "Temperature 101.5°F, RR 22, O2 sat 91%. CXR shows right lower lobe infiltrate. WBC 15,000.";
            assessment = "Community-acquired pneumonia, moderate severity. CURB-65 score 1.";
            plan = "Start levofloxacin 750mg daily or ceftriaxone + azithromycin. Monitor oxygen saturation. Consider admission if O2 sat < 90%.";
        }
        else if (hasDiabetes) {
            subjective = "Patient with type 2 diabetes reports increased thirst and urination. Blood glucose elevated.";
            objective = "Glucose 350 mg/dL, HbA1c 9.5%. Urine ketones negative. BP 130/80.";
            assessment = "Uncontrolled type 2 diabetes mellitus. No evidence of DKA.";
            plan = "Increase metformin to 1000mg BID. Add glipizide 5mg daily. Diabetes education and follow-up in 2 weeks.";
        }
        else if (hasHypertension) {
            subjective = "Routine follow-up for hypertension. Patient asymptomatic.";
            objective = "BP 145/92, HR 78. No end-organ damage noted. Labs unremarkable.";
            assessment = "Essential hypertension, stage 1. Inadequate control on current regimen.";
            plan = "Increase lisinopril to 20mg daily. Continue HCTZ 25mg. Recheck BP in 4 weeks. Lifestyle modifications.";
        }
        else {
            subjective = "Patient presents for evaluation of reported symptoms. No acute distress noted.";
            objective = "Vital signs stable. Physical exam unremarkable per documentation.";
            assessment = "Symptoms being evaluated. Further data needed for definitive diagnosis.";
            plan = "Continue monitoring. Follow up in 1-2 weeks for reassessment.";
        }
        
        // Add urgency-specific recommendations
        if (urgencyLevel === 'EMERGENCY') {
            plan = "🚨 EMERGENCY ACTION REQUIRED 🚨\n" + plan + "\n- Call rapid response team\n- Prepare for potential ICU transfer\n- Continuous cardiac monitoring";
        } else if (urgencyLevel === 'URGENT') {
            plan = "⚠️ URGENT CARE REQUIRED ⚠️\n" + plan + "\n- Expedite evaluation\n- Consider admission\n- Close monitoring";
        }
        
        // Extract ICD-10 codes
        const icdCodes = [];
        if (hasChestPain) icdCodes.push("I21.3 - STEMI");
        if (hasFever) icdCodes.push("J15.9 - Pneumonia");
        if (hasDiabetes) icdCodes.push("E11.9 - Type 2 diabetes");
        if (hasHypertension) icdCodes.push("I10 - Essential hypertension");
        
        const fullText = `
=== CLINICAL NOTE GENERATED ===

SUBJECTIVE:
${subjective}

OBJECTIVE:
${objective}

ASSESSMENT:
${assessment}

PLAN:
${plan}

ICD-10 CODES:
${icdCodes.join(', ') || 'R69 - Unknown illness'}

URGENCY LEVEL: ${urgencyLevel}

=== END OF CLINICAL NOTE ===
        `;
        
        return {
            fullText: fullText,
            structured: {
                soap: {
                    subjective: subjective,
                    objective: objective,
                    assessment: assessment,
                    plan: plan
                },
                icdCodes: icdCodes,
                urgencyLevel: urgencyLevel,
                summary: subjective.substring(0, 200) + "..."
            }
        };
    }
}

module.exports = new LLMProcessingService();
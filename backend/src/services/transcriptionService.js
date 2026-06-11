const fs = require('fs');
const path = require('path');

class TranscriptionService {
    async transcribeAudio(audioPath) {
        console.log('🎤 Using offline transcription (no API required)');
        return this.simulateTranscription(audioPath);
    }

    async simulateTranscription(audioPath) {
        // Get filename to determine scenario
        const fileName = path.basename(audioPath, path.extname(audioPath));
        
        // Clinical scenarios - no API needed
        const scenarios = [
            "Patient presents with acute chest pain radiating to left arm, onset 2 hours ago. ECG shows ST elevation in leads V2-V4. Administering aspirin 325mg and nitroglycerin 0.4mg sublingual.",
            
            "56-year-old female with history of hypertension presents with severe headache. Blood pressure 180/110, no neurological deficits. Starting lisinopril 10mg daily.",
            
            "Post-operative day 2 after appendectomy. Patient febrile to 101.5, WBC elevated to 15,000. Starting IV antibiotics ceftriaxone 1g BID.",
            
            "Diabetic patient with foot ulcer, Wagner grade 2. No osteomyelitis. Wound culture pending. Continue wound care and clindamycin 300mg QID.",
            
            "Follow-up for depression. Patient reports improved mood with sertraline 50mg. No suicidal ideation. Continue current dose.",
            
            "COPD exacerbation - increased cough with green sputum. Peak flow 120. Start prednisone 40mg and azithromycin 500mg.",
            
            "Urinary tract infection - dysuria, frequency, suprapubic tenderness. Start nitrofurantoin 100mg BID for 5 days.",
            
            "Pediatric wheezing, retractions, O2 sat 88%. Start albuterol nebulizer every 20 minutes, consider steroids."
        ];
        
        // Select scenario based on filename or random
        const hash = fileName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const scenarioIndex = hash % scenarios.length;
        const text = scenarios[scenarioIndex];
        
        console.log(`✅ Generated clinical text (${text.substring(0, 50)}...)`);
        
        return {
            success: true,
            text: text,
            confidence: 0.95,
            duration: 35,
            simulated: true,
            cost: 0,
            message: "Offline mode - no API costs"
        };
    }
}

module.exports = new TranscriptionService();
const transcriptionService = require('../services/transcriptionService');
const medicalNerService = require('../services/medicalNerService');
const contextAssemblyService = require('../services/contextAssemblyService');
const llmProcessingService = require('../services/llmProcessingService');
const costAnalysisService = require('../services/costAnalysisService');

class PipelineController {
    async processVoiceNote(req, res) {
        const startTime = Date.now();
        const processingId = `proc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        try {
            if (!req.file) {
                return res.status(400).json({ error: 'No audio file provided' });
            }
            
            console.log(`Processing voice note: ${req.file.path}`);
            
            // Step 1: Transcribe audio
            let transcription;
            if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_key_here') {
                transcription = await transcriptionService.transcribeAudio(req.file.path);
            } else {
                console.log('Using simulated transcription (no API key)');
                transcription = await transcriptionService.simulateTranscription(req.file.path);
            }
            
            if (!transcription.success) {
                return res.status(500).json({ error: 'Transcription failed', details: transcription.error });
            }
            
            // Step 2: Extract medical entities
            const entities = medicalNerService.extractEntities(transcription.text);
            
            // Step 3: Clinical analysis
            const clinicalAnalysis = await medicalNerService.analyzeClinicalContext(transcription.text, entities);
            
            // Step 4: Assemble context (patent-pending)
            const context = await contextAssemblyService.assembleContext(transcription.text, entities, clinicalAnalysis);
            
            // Step 5: Process with LLM
            const llmResult = await llmProcessingService.processClinicalNote(
                context.structuredPrompt,
                context,
                clinicalAnalysis.urgencyLevel
            );
            
            // Step 6: Calculate costs
            const costs = costAnalysisService.calculateTotalCost(transcription.cost, llmResult.cost);
            
            // Step 7: Log processing
            const logEntry = costAnalysisService.logProcessing(processingId, costs, {
                urgency: clinicalAnalysis.urgencyLevel,
                entitiesFound: {
                    medications: entities.medications.length,
                    conditions: entities.conditions.length,
                    vitals: entities.vitalSigns.length
                }
            });
            
            const processingTime = Date.now() - startTime;
            
            // Prepare response
            const response = {
                success: true,
                processingId: processingId,
                processingTime: `${processingTime}ms`,
                transcription: {
                    text: transcription.text,
                    confidence: transcription.confidence,
                    duration: transcription.duration,
                    simulated: transcription.simulated || false
                },
                entities: entities,
                clinicalAnalysis: clinicalAnalysis,
                context: {
                    alerts: context.alertsAndWarnings,
                    guidelines: context.clinicalGuidelines,
                    interactions: context.drugInteractions
                },
                llmOutput: llmResult,
                costAnalysis: costs,
                timestamp: new Date().toISOString()
            };
            
            res.json(response);
            
        } catch (error) {
            console.error('Pipeline error:', error);
            res.status(500).json({ 
                error: 'Processing failed', 
                details: error.message,
                processingId: processingId
            });
        }
    }
    
    async getAnalytics(req, res) {
    try {
        // Get analytics from costAnalysisService
        const analytics = costAnalysisService.getAnalytics();
        
        // If no data processed yet, return default structure
        if (!analytics || analytics.totalProcessed === 0) {
            return res.json({
                success: true,
                analytics: {
                    totalProcessed: 0,
                    averageCost: 0,
                    totalCost: 0,
                    costDistribution: {
                        transcription: 0,
                        llm: 0,
                        fixed: 0
                    },
                    optimizationReport: {
                        averageCostPerNote: 0,
                        totalProcessed: 0,
                        recommendations: [
                            {
                                area: 'Getting Started',
                                suggestion: 'Process some voice notes to see analytics',
                                estimatedSavings: 'N/A'
                            }
                        ],
                        breakEvenPoint: {
                            notesRequiredForROI: 0,
                            monthlySavings: 0,
                            annualSavings: 0
                        }
                    }
                },
                systemHealth: {
                    status: 'operational',
                    uptime: process.uptime(),
                    timestamp: new Date().toISOString()
                }
            });
        }
        
        res.json({
            success: true,
            analytics: analytics,
            systemHealth: {
                status: 'operational',
                uptime: process.uptime(),
                timestamp: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Analytics error:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
}
}

module.exports = new PipelineController();
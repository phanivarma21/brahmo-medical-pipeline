class CostAnalysisService {
    constructor() {
        this.processingHistory = [];
    }

    calculateTotalCost(transcriptionCost, llmCost) {
        const total = (transcriptionCost || 0) + (llmCost || 0);
        
        return {
            transcription: transcriptionCost || 0,
            llmProcessing: llmCost || 0,
            ner: 0.001,
            contextAssembly: 0.002,
            total: total,
            estimatedAnnual: total * 12000, // 1000 notes/month
            costPerNote: total
        };
    }

    logProcessing(processingId, costs, metadata) {
        const logEntry = {
            processingId,
            timestamp: new Date().toISOString(),
            totalCost: costs.total,
            breakdown: costs,
            metadata: metadata
        };
        
        this.processingHistory.push(logEntry);
        
        // Keep last 100 entries
        if (this.processingHistory.length > 100) {
            this.processingHistory.shift();
        }
        
        return logEntry;
    }

    getAnalytics() {
        if (this.processingHistory.length === 0) {
            return {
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
                            area: 'Start Processing',
                            suggestion: 'Upload and process voice notes to see analytics data',
                            estimatedSavings: 'N/A'
                        }
                    ],
                    breakEvenPoint: {
                        notesRequiredForROI: 0,
                        monthlySavings: 0,
                        annualSavings: 0
                    }
                }
            };
        }
        
        const totalCost = this.processingHistory.reduce((sum, p) => sum + p.totalCost, 0);
        const averageCost = totalCost / this.processingHistory.length;
        
        const transcriptionTotal = this.processingHistory.reduce((sum, p) => sum + (p.breakdown.transcription || 0), 0);
        const llmTotal = this.processingHistory.reduce((sum, p) => sum + (p.breakdown.llmProcessing || 0), 0);
        const fixedTotal = this.processingHistory.reduce((sum, p) => sum + (p.breakdown.ner || 0) + (p.breakdown.contextAssembly || 0), 0);
        
        return {
            totalProcessed: this.processingHistory.length,
            averageCost: averageCost,
            totalCost: totalCost,
            costDistribution: {
                transcription: transcriptionTotal,
                llm: llmTotal,
                fixed: fixedTotal
            },
            optimizationReport: {
                averageCostPerNote: averageCost,
                totalProcessed: this.processingHistory.length,
                recommendations: [
                    {
                        area: 'Cost Optimization',
                        suggestion: 'Use batch processing for non-urgent notes to reduce API overhead',
                        estimatedSavings: '20-30%'
                    },
                    {
                        area: 'Model Selection',
                        suggestion: 'Use smaller models for routine cases to reduce costs',
                        estimatedSavings: '40-60%'
                    },
                    {
                        area: 'Caching',
                        suggestion: 'Cache patient context and frequent entities',
                        estimatedSavings: '15-25%'
                    }
                ],
                breakEvenPoint: {
                    notesRequiredForROI: 8333,
                    monthlySavings: averageCost * 1000 * 0.4,
                    annualSavings: averageCost * 12000 * 0.4
                }
            }
        };
    }
}

module.exports = new CostAnalysisService();
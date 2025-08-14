// Statistics Class - Tracks and analyzes simulation data

class Statistics {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.populationData = [];
        this.generationData = [];
        this.traitEvolution = {
            speed: [],
            energyEfficiency: [],
            lifespan: [],
            size: []
        };
        this.eventLog = [];
        this.startTime = Date.now();
        this.lastUpdateTime = Date.now();
    }
    
    update(environment) {
        const currentTime = Date.now();
        const stats = environment.getStatistics();
        
        // Record population data
        this.populationData.push({
            timestamp: currentTime,
            population: stats.population,
            averageAge: stats.averageAge,
            averageEnergy: stats.averageEnergy,
            foodCount: stats.foodCount,
            generation: stats.currentGeneration
        });
        
        // Keep data size manageable
        if (this.populationData.length > 1000) {
            this.populationData.shift();
        }
        
        // Track trait evolution
        if (environment.organisms.length > 0) {
            this.recordTraitEvolution(environment.organisms, currentTime);
        }
        
        // Log significant events
        this.checkForEvents(stats, environment);
        
        this.lastUpdateTime = currentTime;
    }
    
    recordTraitEvolution(organisms, timestamp) {
        const traits = {
            speed: [],
            energyEfficiency: [],
            lifespan: [],
            size: []
        };
        
        // Collect all trait values
        organisms.forEach(organism => {
            traits.speed.push(organism.traits.speed);
            traits.energyEfficiency.push(organism.traits.energyEfficiency);
            traits.lifespan.push(organism.traits.lifespan);
            traits.size.push(organism.traits.size);
        });
        
        // Calculate averages and record
        for (const trait in traits) {
            if (traits[trait].length > 0) {
                const average = traits[trait].reduce((sum, val) => sum + val, 0) / traits[trait].length;
                const variance = this.calculateVariance(traits[trait]);
                
                this.traitEvolution[trait].push({
                    timestamp: timestamp,
                    average: average,
                    variance: variance,
                    min: Math.min(...traits[trait]),
                    max: Math.max(...traits[trait])
                });
                
                // Keep data size manageable
                if (this.traitEvolution[trait].length > 500) {
                    this.traitEvolution[trait].shift();
                }
            }
        }
    }
    
    checkForEvents(stats, environment) {
        const currentTime = Date.now();
        
        // Population milestones
        if (stats.population >= 100 && !this.hasEvent('population_100')) {
            this.logEvent('population_milestone', 'Population reached 100 organisms', currentTime);
        }
        
        if (stats.population >= 200 && !this.hasEvent('population_200')) {
            this.logEvent('population_milestone', 'Population reached 200 organisms', currentTime);
        }
        
        // Generation milestones
        if (stats.currentGeneration >= 10 && !this.hasEvent('generation_10')) {
            this.logEvent('generation_milestone', 'Reached generation 10', currentTime);
        }
        
        if (stats.currentGeneration >= 50 && !this.hasEvent('generation_50')) {
            this.logEvent('generation_milestone', 'Reached generation 50', currentTime);
        }
        
        // Population crashes
        if (stats.population <= 5 && stats.population > 0) {
            this.logEvent('population_crash', `Population dropped to ${stats.population}`, currentTime);
        }
        
        // Extinction
        if (stats.population === 0) {
            this.logEvent('extinction', 'All organisms have died', currentTime);
        }
        
        // High diversity
        if (stats.diversity > 80 && !this.hasEvent('high_diversity')) {
            this.logEvent('high_diversity', 'High genetic diversity achieved', currentTime);
        }
    }
    
    logEvent(type, message, timestamp = Date.now()) {
        this.eventLog.push({
            type: type,
            message: message,
            timestamp: timestamp,
            id: `${type}_${timestamp}`
        });
        
        // Keep event log manageable
        if (this.eventLog.length > 100) {
            this.eventLog.shift();
        }
    }
    
    hasEvent(eventId) {
        return this.eventLog.some(event => event.id.includes(eventId));
    }
    
    calculateVariance(values) {
        if (values.length === 0) return 0;
        const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
        const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
        return squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
    }
    
    getPopulationTrend(periods = 10) {
        if (this.populationData.length < periods) return 'insufficient_data';
        
        const recent = this.populationData.slice(-periods);
        const firstPop = recent[0].population;
        const lastPop = recent[recent.length - 1].population;
        
        const change = (lastPop - firstPop) / firstPop;
        
        if (change > 0.1) return 'growing';
        if (change < -0.1) return 'declining';
        return 'stable';
    }
    
    getTraitTrend(trait, periods = 10) {
        const data = this.traitEvolution[trait];
        if (!data || data.length < periods) return 'insufficient_data';
        
        const recent = data.slice(-periods);
        const firstAvg = recent[0].average;
        const lastAvg = recent[recent.length - 1].average;
        
        const change = (lastAvg - firstAvg) / firstAvg;
        
        if (change > 0.05) return 'increasing';
        if (change < -0.05) return 'decreasing';
        return 'stable';
    }
    
    getEvolutionaryPressures() {
        const pressures = [];
        
        // Analyze recent population data
        if (this.populationData.length > 20) {
            const recent = this.populationData.slice(-20);
            const avgFood = recent.reduce((sum, d) => sum + d.foodCount, 0) / recent.length;
            const avgPop = recent.reduce((sum, d) => sum + d.population, 0) / recent.length;
            
            const foodPerOrganism = avgFood / Math.max(1, avgPop);
            
            if (foodPerOrganism < 0.5) {
                pressures.push({
                    type: 'resource_scarcity',
                    severity: 'high',
                    description: 'Limited food resources creating survival pressure'
                });
            }
            
            if (avgPop > 150) {
                pressures.push({
                    type: 'overcrowding',
                    severity: 'medium',
                    description: 'High population density increasing competition'
                });
            }
        }
        
        // Analyze trait evolution
        for (const trait in this.traitEvolution) {
            const trend = this.getTraitTrend(trait);
            if (trend === 'increasing' || trend === 'decreasing') {
                pressures.push({
                    type: 'selection_pressure',
                    severity: 'medium',
                    description: `${trait} is ${trend}, indicating selective pressure`
                });
            }
        }
        
        return pressures;
    }
    
    getSimulationSummary() {
        const runtime = Date.now() - this.startTime;
        const currentStats = this.populationData.length > 0 ? 
            this.populationData[this.populationData.length - 1] : null;
        
        return {
            runtime: runtime,
            runtimeFormatted: this.formatTime(runtime),
            totalDataPoints: this.populationData.length,
            currentPopulation: currentStats ? currentStats.population : 0,
            maxPopulation: Math.max(...this.populationData.map(d => d.population), 0),
            currentGeneration: currentStats ? currentStats.generation : 0,
            totalEvents: this.eventLog.length,
            populationTrend: this.getPopulationTrend(),
            evolutionaryPressures: this.getEvolutionaryPressures()
        };
    }
    
    formatTime(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds % 60}s`;
        } else {
            return `${seconds}s`;
        }
    }
    
    exportData() {
        return {
            populationData: this.populationData,
            traitEvolution: this.traitEvolution,
            eventLog: this.eventLog,
            summary: this.getSimulationSummary(),
            exportTimestamp: new Date().toISOString()
        };
    }
    
    importData(data) {
        if (data.populationData) this.populationData = data.populationData;
        if (data.traitEvolution) this.traitEvolution = data.traitEvolution;
        if (data.eventLog) this.eventLog = data.eventLog;
        
        // Recalculate start time based on data
        if (this.populationData.length > 0) {
            this.startTime = this.populationData[0].timestamp;
        }
    }
    
    getRecentEvents(count = 5) {
        return this.eventLog.slice(-count).reverse();
    }
    
    getTraitEvolutionData(trait) {
        return this.traitEvolution[trait] || [];
    }
    
    getPopulationHistory() {
        return this.populationData.map(d => d.population);
    }
    
    getGenerationHistory() {
        return this.populationData.map(d => d.generation);
    }
}

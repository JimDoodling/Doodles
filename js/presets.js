// Presets Class - Manages predefined simulation configurations

class Presets {
    constructor() {
        this.presets = {
            default: {
                name: "Default",
                description: "Balanced simulation with moderate evolution pressure",
                icon: "🌱",
                parameters: {
                    initialPopulation: 50,
                    carryingCapacity: 200,
                    moveSpeed: 2.0,
                    energyEfficiency: 1.0,
                    reproductionRate: 0.05,
                    lifespan: 500,
                    foodAbundance: 1.0,
                    mutationRate: 0.02
                },
                environment: {
                    obstacles: false,
                    predators: false,
                    climate: "stable"
                }
            },
            
            fastEvolution: {
                name: "Fast Evolution",
                description: "High mutation rate and selection pressure for rapid evolution",
                icon: "⚡",
                parameters: {
                    initialPopulation: 30,
                    carryingCapacity: 100,
                    moveSpeed: 3.0,
                    energyEfficiency: 0.8,
                    reproductionRate: 0.08,
                    lifespan: 300,
                    foodAbundance: 0.7,
                    mutationRate: 0.05
                },
                environment: {
                    obstacles: false,
                    predators: false,
                    climate: "variable"
                }
            },
            
            survival: {
                name: "Survival Mode",
                description: "Harsh conditions with limited resources",
                icon: "💀",
                parameters: {
                    initialPopulation: 20,
                    carryingCapacity: 50,
                    moveSpeed: 1.5,
                    energyEfficiency: 1.2,
                    reproductionRate: 0.03,
                    lifespan: 800,
                    foodAbundance: 0.4,
                    mutationRate: 0.01
                },
                environment: {
                    obstacles: true,
                    predators: false,
                    climate: "harsh"
                }
            },
            
            paradise: {
                name: "Paradise",
                description: "Abundant resources with minimal selection pressure",
                icon: "🌺",
                parameters: {
                    initialPopulation: 100,
                    carryingCapacity: 500,
                    moveSpeed: 2.5,
                    energyEfficiency: 1.5,
                    reproductionRate: 0.1,
                    lifespan: 1000,
                    foodAbundance: 2.0,
                    mutationRate: 0.03
                },
                environment: {
                    obstacles: false,
                    predators: false,
                    climate: "ideal"
                }
            },
            
            competition: {
                name: "Competition",
                description: "High population density with resource competition",
                icon: "⚔️",
                parameters: {
                    initialPopulation: 80,
                    carryingCapacity: 120,
                    moveSpeed: 2.2,
                    energyEfficiency: 0.9,
                    reproductionRate: 0.06,
                    lifespan: 400,
                    foodAbundance: 0.8,
                    mutationRate: 0.025
                },
                environment: {
                    obstacles: false,
                    predators: false,
                    climate: "competitive"
                }
            },
            
            exploration: {
                name: "Exploration",
                description: "Large world with scattered resources encouraging movement",
                icon: "🗺️",
                parameters: {
                    initialPopulation: 40,
                    carryingCapacity: 150,
                    moveSpeed: 3.5,
                    energyEfficiency: 0.7,
                    reproductionRate: 0.04,
                    lifespan: 600,
                    foodAbundance: 0.6,
                    mutationRate: 0.03
                },
                environment: {
                    obstacles: true,
                    predators: false,
                    climate: "varied"
                }
            }
        };
        
        this.customPresets = this.loadCustomPresets();
    }
    
    getPreset(name) {
        return this.presets[name] || this.customPresets[name] || null;
    }
    
    getAllPresets() {
        return { ...this.presets, ...this.customPresets };
    }
    
    getPresetNames() {
        return [...Object.keys(this.presets), ...Object.keys(this.customPresets)];
    }
    
    saveCustomPreset(name, parameters, description = "", icon = "🧬") {
        const preset = {
            name: name,
            description: description,
            icon: icon,
            parameters: { ...parameters },
            environment: {
                obstacles: false,
                predators: false,
                climate: "custom"
            },
            custom: true,
            created: new Date().toISOString()
        };
        
        this.customPresets[name] = preset;
        this.saveCustomPresets();
        return preset;
    }
    
    deleteCustomPreset(name) {
        if (this.customPresets[name]) {
            delete this.customPresets[name];
            this.saveCustomPresets();
            return true;
        }
        return false;
    }
    
    loadCustomPresets() {
        try {
            const saved = localStorage.getItem('cellularLifeCustomPresets');
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.warn('Failed to load custom presets:', error);
            return {};
        }
    }
    
    saveCustomPresets() {
        try {
            localStorage.setItem('cellularLifeCustomPresets', JSON.stringify(this.customPresets));
        } catch (error) {
            console.warn('Failed to save custom presets:', error);
        }
    }
    
    exportPresets() {
        const allPresets = this.getAllPresets();
        const exportData = {
            presets: allPresets,
            exportDate: new Date().toISOString(),
            version: "1.0"
        };
        
        const jsonString = JSON.stringify(exportData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cellular-life-presets-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    importPresets(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (data.presets) {
                        // Import custom presets only (don't overwrite built-in ones)
                        Object.entries(data.presets).forEach(([name, preset]) => {
                            if (preset.custom || !this.presets[name]) {
                                this.customPresets[name] = preset;
                            }
                        });
                        this.saveCustomPresets();
                        resolve(Object.keys(data.presets).length);
                    } else {
                        reject(new Error('Invalid preset file format'));
                    }
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsText(file);
        });
    }
    
    getPresetRecommendations(currentStats) {
        const recommendations = [];
        
        // Analyze current simulation state and recommend presets
        if (currentStats.population === 0) {
            recommendations.push({
                preset: 'paradise',
                reason: 'Population extinct - try easier conditions'
            });
        } else if (currentStats.population < 10) {
            recommendations.push({
                preset: 'default',
                reason: 'Low population - try more balanced conditions'
            });
        } else if (currentStats.currentGeneration < 5) {
            recommendations.push({
                preset: 'fastEvolution',
                reason: 'Slow evolution - try higher mutation rate'
            });
        } else if (currentStats.population > 150) {
            recommendations.push({
                preset: 'competition',
                reason: 'High population - add competitive pressure'
            });
        }
        
        return recommendations;
    }
    
    createPresetFromCurrentState(simulation, name, description = "") {
        const parameters = {};
        const parameterNames = [
            'initialPopulation', 'carryingCapacity', 'moveSpeed', 'energyEfficiency',
            'reproductionRate', 'lifespan', 'foodAbundance', 'mutationRate'
        ];
        
        parameterNames.forEach(param => {
            parameters[param] = simulation.getParameter(param);
        });
        
        return this.saveCustomPreset(name, parameters, description);
    }
    
    validatePreset(preset) {
        const requiredParams = [
            'initialPopulation', 'carryingCapacity', 'moveSpeed', 'energyEfficiency',
            'reproductionRate', 'lifespan', 'foodAbundance', 'mutationRate'
        ];
        
        if (!preset.parameters) return false;
        
        return requiredParams.every(param => 
            preset.parameters.hasOwnProperty(param) && 
            typeof preset.parameters[param] === 'number'
        );
    }
    
    getPresetCategories() {
        const categories = {
            beginner: ['default', 'paradise'],
            intermediate: ['competition', 'exploration'],
            advanced: ['survival', 'fastEvolution'],
            custom: Object.keys(this.customPresets)
        };
        
        return categories;
    }
    
    searchPresets(query) {
        const allPresets = this.getAllPresets();
        const results = [];
        
        Object.entries(allPresets).forEach(([name, preset]) => {
            const searchText = `${preset.name} ${preset.description}`.toLowerCase();
            if (searchText.includes(query.toLowerCase())) {
                results.push({ name, preset });
            }
        });
        
        return results;
    }
    
    getPresetStats() {
        const stats = {
            total: Object.keys(this.presets).length + Object.keys(this.customPresets).length,
            builtin: Object.keys(this.presets).length,
            custom: Object.keys(this.customPresets).length,
            mostUsed: this.getMostUsedPreset(),
            categories: this.getPresetCategories()
        };
        
        return stats;
    }
    
    getMostUsedPreset() {
        try {
            const usage = JSON.parse(localStorage.getItem('presetUsage') || '{}');
            let mostUsed = 'default';
            let maxCount = 0;
            
            Object.entries(usage).forEach(([preset, count]) => {
                if (count > maxCount) {
                    maxCount = count;
                    mostUsed = preset;
                }
            });
            
            return mostUsed;
        } catch (error) {
            return 'default';
        }
    }
    
    trackPresetUsage(presetName) {
        try {
            const usage = JSON.parse(localStorage.getItem('presetUsage') || '{}');
            usage[presetName] = (usage[presetName] || 0) + 1;
            localStorage.setItem('presetUsage', JSON.stringify(usage));
        } catch (error) {
            console.warn('Failed to track preset usage:', error);
        }
    }
    
    resetUsageStats() {
        try {
            localStorage.removeItem('presetUsage');
        } catch (error) {
            console.warn('Failed to reset usage stats:', error);
        }
    }
}

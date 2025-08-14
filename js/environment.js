// Environment Class - Manages the simulation world and resources

class Environment {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.organisms = [];
        this.food = [];
        this.obstacles = [];
        
        // Environmental parameters
        this.foodSpawnRate = 0.95;
        this.maxFood = 300;
        this.mutationRate = 0.02;
        this.carryingCapacity = 800;
        
        // Famine system for performance management
        this.famineMultiplier = 1.0; // 1.0 = normal, 0.2 = famine (80% reduction)
        
        // Statistics tracking
        this.totalBorn = 0;
        this.totalDied = 0;
        this.currentGeneration = 0;
        this.populationHistory = [];
        this.generationHistory = [];
        
        // Initialize environment
        this.spawnInitialFood();
        
        // Initialize pheromone system
        this.pheromones = [];
        
        // Climate system and noise parameters
        this.noiseScale = 4.0;
        this.noiseAmplitude = 1.0;
        this.biomeDistortion = 2.0;
        this.manualGridSize = 20; // Manual grid size control
        this.regenerateClimateMap();
    }
    
    update() {
        // Update all organisms
        this.updateOrganisms();
        
        // Spawn new food
        this.spawnFood();
        
        // Update pheromones
        this.updatePheromones();
        
        // Update statistics
        this.updateStatistics();
        
        // Clean up dead organisms
        this.organisms = this.organisms.filter(organism => organism.isAlive());
    }
    
    reset() {
        // Clear all organisms, food, and obstacles
        this.organisms = [];
        this.food = [];
        this.obstacles = [];
        this.pheromones = [];
        
        // Reset statistics
        this.totalBorn = 0;
        this.totalDied = 0;
        this.currentGeneration = 0;
        this.populationHistory = [];
        this.generationHistory = [];
        
        // Generate a new random climate map with diverse biomes
        this.climateMap = this.generateClimateMap();
        
        // Spawn initial food based on new climate
        this.spawnInitialFood();
        
        console.log('🔄 Environment reset with new diverse climate map');
    }
    
    setParameters(params) {
        // Update environmental parameters
        Object.entries(params).forEach(([key, value]) => {
            if (key === 'foodAbundance') {
                this.foodSpawnRate = value;
                this.maxFood = Math.floor(100 * value);
            } else if (key === 'mutationRate') {
                this.mutationRate = value;
            } else if (key === 'carryingCapacity') {
                this.carryingCapacity = value;
            } else if (key === 'climateVariation') {
                this.climateVariation = value;
                this.climateMap = this.generateClimateMap();
            } else if (key === 'globalTemperature') {
                this.globalTemperature = value;
            } else if (key === 'seasonality') {
                this.seasonality = value;
            } else if (key === 'weatherIntensity') {
                this.weatherIntensity = value;
            } else if (key === 'predatorPressure') {
                this.predatorPressure = value;
            } else if (key === 'diseaseRate') {
                this.diseaseRate = value;
            } else if (key === 'migrationRate') {
                this.migrationRate = value;
            } else if (key === 'resourceCompetition') {
                this.resourceCompetition = value;
            }
        });
    }
    
    setNoiseParameters(params) {
        // Initialize noise parameters if they don't exist
        if (!this.noiseParameters) {
            this.noiseParameters = {
                noiseScale: 4.0,
                noiseAmplitude: 1.0,
                biomeDistortion: 2.0
            };
        }
        
        // Update noise parameters
        Object.entries(params).forEach(([key, value]) => {
            this.noiseParameters[key] = value;
        });
        
        console.log('🌊 Updated noise parameters:', this.noiseParameters);
    }
    
    regenerateClimateMap() {
        // Generate a new climate map with current parameters
        this.climateMap = this.generateClimateMap();
        
        // Clear existing food and respawn based on new climate
        this.food = [];
        this.spawnInitialFood();
        
        console.log('🔄 Climate map regenerated with new parameters');
    }
    
    updatePheromones() {
        if (!this.pheromones) this.pheromones = [];
        
        // Age all pheromones and remove expired ones
        this.pheromones = this.pheromones.filter(pheromone => {
            pheromone.age++;
            
            // Pheromones decay over time
            pheromone.strength *= 0.995; // Gradual decay
            
            // Remove if too old or too weak
            return pheromone.age < pheromone.maxAge && pheromone.strength > 0.1;
        });
        
        // Limit total pheromones to prevent memory issues
        if (this.pheromones.length > 500) {
            // Remove oldest pheromones first
            this.pheromones.sort((a, b) => b.age - a.age);
            this.pheromones = this.pheromones.slice(0, 500);
        }
    }
    
    updateOrganisms() {
        // Update each organism and remove dead ones
        for (let i = this.organisms.length - 1; i >= 0; i--) {
            const organism = this.organisms[i];
            const isAlive = organism.update(this);
            
            if (!isAlive) {
                this.organisms.splice(i, 1);
                this.totalDied++;
            }
        }
    }
    
    spawnFood() {
        // Apply famine multiplier to food spawning rate
        const effectiveFoodSpawnRate = this.foodSpawnRate * this.famineMultiplier;
        const effectiveMaxFood = Math.floor(this.maxFood * this.famineMultiplier);
        
        if (this.food.length < effectiveMaxFood && Math.random() < effectiveFoodSpawnRate) {
            const food = {
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: 2 + Math.random() * 3,
                energy: 35 + Math.random() * 25,
                type: Math.random() < 0.8 ? 'normal' : 'super',
                age: 0,
                maxAge: 500 + Math.random() * 1000
            };
            
            if (food.type === 'super') {
                food.energy *= 2;
                food.size *= 1.5;
            }
            
            this.food.push(food);
        }
        
        // Age and remove old food
        for (let i = this.food.length - 1; i >= 0; i--) {
            this.food[i].age++;
            if (this.food[i].age > this.food[i].maxAge) {
                this.food.splice(i, 1);
            }
        }
    }
    
    spawnInitialFood() {
        this.food = [];
        
        // Initialize biome food densities if they don't exist
        if (!this.biomeFoodDensities) {
            this.biomeFoodDensities = {
                desert: 0.3,
                arid: 0.6,
                temperate: 1.0,
                tropical: 1.4,
                rainforest: 1.8
            };
        }
        
        // Use manual grid size (user-controlled)
        const gridSize = this.manualGridSize;
        
        // Spawn food based on biome density
        // Ensure minimum food per cell to prevent zero food spawning
        const baseFoodPerCell = (this.maxFood * this.foodSpawnRate) / (gridSize * gridSize);
        const foodPerCell = Math.max(1, Math.floor(baseFoodPerCell));
        
        console.log(`🔧 Food spawning: maxFood=${this.maxFood}, spawnRate=${this.foodSpawnRate}, gridSize=${gridSize}, foodPerCell=${foodPerCell}`);
        
        for (let x = 0; x < gridSize; x++) {
            for (let y = 0; y < gridSize; y++) {
                if (this.climateMap && this.climateMap[x] && this.climateMap[x][y]) {
                    const biome = this.climateMap[x][y];
                    const biomeType = biome.type;
                    const biomeDensity = this.biomeFoodDensities[biomeType] || 1.0;
                    
                    // Calculate food count for this biome cell
                    const cellFoodCount = Math.floor(foodPerCell * biomeDensity);
                    
                    // Spawn food in this biome cell
                    for (let i = 0; i < cellFoodCount; i++) {
                        const cellX = (x / gridSize) * this.width;
                        const cellY = (y / gridSize) * this.height;
                        const cellWidth = this.width / gridSize;
                        const cellHeight = this.height / gridSize;
                        
                        const food = {
                            x: cellX + Math.random() * cellWidth,
                            y: cellY + Math.random() * cellHeight,
                            size: 2 + Math.random() * 3,
                            energy: 25 + Math.random() * 15,
                            type: 'normal',
                            age: Math.random() * 200,
                            maxAge: 500 + Math.random() * 1000,
                            biome: biomeType
                        };
                        this.food.push(food);
                    }
                }
            }
        }
        
        console.log(`🍃 Spawned ${this.food.length} food items based on biome densities`);
    }
    
    addOrganism(x, y, traits = {}) {
        const organism = new Organism(x, y, traits);
        this.organisms.push(organism);
        this.totalBorn++;
        return organism;
    }
    
    addRandomOrganisms(count) {
        for (let i = 0; i < count; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            this.addOrganism(x, y);
        }
    }
    
    updateStatistics() {
        // Population tracking
        this.populationHistory.push(this.organisms.length);
        if (this.populationHistory.length > 1000) {
            this.populationHistory.shift();
        }
        
        // Generation tracking
        if (this.organisms.length > 0) {
            const maxGeneration = Math.max(...this.organisms.map(o => o.generation));
            if (maxGeneration > this.currentGeneration) {
                this.currentGeneration = maxGeneration;
                this.generationHistory.push({
                    generation: maxGeneration,
                    population: this.organisms.length,
                    timestamp: Date.now()
                });
            }
        }
    }
    
    applyEnvironmentalPressures() {
        // Overcrowding pressure
        if (this.organisms.length > this.carryingCapacity) {
            const excess = this.organisms.length - this.carryingCapacity;
            const pressureFactor = excess / this.carryingCapacity;
            
            // Increase energy consumption for all organisms
            this.organisms.forEach(organism => {
                organism.energy -= pressureFactor * 2;
            });
        }
        
        // Resource scarcity
        const foodPerOrganism = this.food.length / Math.max(1, this.organisms.length);
        if (foodPerOrganism < 0.5) {
            // Reduce food spawn rate when scarce
            this.foodSpawnRate *= 0.95;
        } else if (foodPerOrganism > 2) {
            // Increase food spawn rate when abundant
            this.foodSpawnRate *= 1.05;
        }
        
        // Keep food spawn rate within bounds
        this.foodSpawnRate = Math.max(0.1, Math.min(2.0, this.foodSpawnRate));
    }
    
    getStatistics() {
        if (this.organisms.length === 0) {
            return {
                population: 0,
                averageAge: 0,
                averageEnergy: 0,
                averageGeneration: 0,
                totalBorn: this.totalBorn,
                totalDied: this.totalDied,
                foodCount: this.food.length,
                currentGeneration: this.currentGeneration,
                diversity: 0
            };
        }
        
        const totalAge = this.organisms.reduce((sum, o) => sum + o.age, 0);
        const totalEnergy = this.organisms.reduce((sum, o) => sum + o.energy, 0);
        const totalGeneration = this.organisms.reduce((sum, o) => sum + o.generation, 0);
        
        // Calculate genetic diversity (simplified)
        const speeds = this.organisms.map(o => o.traits.speed);
        const speedVariance = this.calculateVariance(speeds);
        const diversity = Math.min(100, speedVariance * 50);
        
        return {
            population: this.organisms.length,
            averageAge: Math.round(totalAge / this.organisms.length),
            averageEnergy: Math.round(totalEnergy / this.organisms.length),
            averageGeneration: Math.round(totalGeneration / this.organisms.length),
            totalBorn: this.totalBorn,
            totalDied: this.totalDied,
            foodCount: this.food.length,
            currentGeneration: this.currentGeneration,
            diversity: Math.round(diversity)
        };
    }
    
    calculateVariance(values) {
        if (values.length === 0) return 0;
        const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
        const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
        return squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
    }
    
    getTraitDistribution(traitName) {
        if (this.organisms.length === 0) return [];
        
        return this.organisms.map(organism => ({
            id: organism.id,
            value: organism.traits[traitName],
            generation: organism.generation,
            age: organism.age
        }));
    }
    
    reset() {
        this.organisms = [];
        this.food = [];
        this.obstacles = [];
        this.totalBorn = 0;
        this.totalDied = 0;
        this.currentGeneration = 0;
        this.populationHistory = [];
        this.generationHistory = [];
        this.foodSpawnRate = 0.5;
        this.spawnInitialFood();
    }
    
    setParameters(params) {
        if (params.foodAbundance !== undefined) {
            this.foodSpawnRate = params.foodAbundance;
            this.maxFood = Math.floor(100 * params.foodAbundance);
        }
        
        if (params.mutationRate !== undefined) {
            this.mutationRate = params.mutationRate;
        }
        
        if (params.carryingCapacity !== undefined) {
            this.carryingCapacity = params.carryingCapacity;
        }
        
        // Climate parameters
        if (params.globalTemperature !== undefined) {
            this.globalTemperature = params.globalTemperature;
        }
        if (params.seasonality !== undefined) {
            this.seasonality = params.seasonality;
        }
        if (params.weatherIntensity !== undefined) {
            this.weatherIntensity = params.weatherIntensity;
        }
        if (params.climateVariation !== undefined) {
            this.climateVariation = params.climateVariation;
            this.climateMap = this.generateClimateMap();
        }
    }
    
    generateClimateMap() {
        // Use manual grid size (user-controlled)
        const gridSize = this.manualGridSize;
        const climateMap = [];
        
        // Create multiple random seeds for different noise layers
        const seeds = [
            Math.random() * 1000,
            Math.random() * 1000,
            Math.random() * 1000,
            Math.random() * 1000
        ];
        
        // Simple hash function for pseudo-random values
        const hash = (x, y, seed) => {
            // Ensure inputs are valid numbers
            if (!isFinite(x) || !isFinite(y) || !isFinite(seed)) {
                return 0;
            }
            let h = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
            let result = (h - Math.floor(h)) * 2 - 1; // Return value between -1 and 1
            return isFinite(result) ? result : 0;
        };
        
        // Smooth interpolation function
        const smoothstep = (t) => t * t * (3 - 2 * t);
        
        // 2D noise function that creates organic patterns
        const noise2D = (x, y, scale, seed) => {
            // Safety checks
            if (!isFinite(x) || !isFinite(y) || !isFinite(scale) || !isFinite(seed) || scale === 0) {
                return 0;
            }
            
            const scaledX = x / scale;
            const scaledY = y / scale;
            
            const x0 = Math.floor(scaledX);
            const x1 = x0 + 1;
            const y0 = Math.floor(scaledY);
            const y1 = y0 + 1;
            
            const sx = scaledX - x0;
            const sy = scaledY - y0;
            
            const n00 = hash(x0, y0, seed);
            const n10 = hash(x1, y0, seed);
            const n01 = hash(x0, y1, seed);
            const n11 = hash(x1, y1, seed);
            
            const sx_smooth = smoothstep(sx);
            const sy_smooth = smoothstep(sy);
            
            const nx0 = n00 * (1 - sx_smooth) + n10 * sx_smooth;
            const nx1 = n01 * (1 - sx_smooth) + n11 * sx_smooth;
            
            const result = nx0 * (1 - sy_smooth) + nx1 * sy_smooth;
            return isFinite(result) ? result : 0;
        };
        
        // Initialize noise parameters if they don't exist
        if (!this.noiseParameters) {
            this.noiseParameters = {
                noiseScale: 4.0,
                noiseAmplitude: 1.0,
                biomeDistortion: 2.0
            };
        }
        
        // Generate truly organic biome shapes using Voronoi-like approach
        const generateOrganicBiome = (x, y) => {
            // Create multiple "seed points" for different biomes
            const biomeSeeds = [
                { x: 3 + seeds[0] * 0.01, y: 7 + seeds[1] * 0.01, type: 'rainforest' },
                { x: 15 + seeds[1] * 0.01, y: 4 + seeds[2] * 0.01, type: 'tropical' },
                { x: 8 + seeds[2] * 0.01, y: 16 + seeds[3] * 0.01, type: 'temperate' },
                { x: 18 + seeds[3] * 0.01, y: 12 + seeds[0] * 0.01, type: 'arid' },
                { x: 5 + seeds[0] * 0.01, y: 2 + seeds[1] * 0.01, type: 'desert' },
                { x: 12 + seeds[2] * 0.01, y: 18 + seeds[3] * 0.01, type: 'tropical' },
                { x: 1 + seeds[3] * 0.01, y: 10 + seeds[0] * 0.01, type: 'temperate' }
            ];
            
            // Find closest biome seed with noise distortion
            let closestDistance = Infinity;
            let closestBiome = 'temperate';
            
            biomeSeeds.forEach(seed => {
                // Add organic distortion to distance calculation using noise parameters
                const noiseDistortion = 
                    noise2D(x, y, this.noiseParameters.noiseScale, seeds[0]) * this.noiseParameters.biomeDistortion +
                    noise2D(x, y, this.noiseParameters.noiseScale * 0.5, seeds[1]) * this.noiseParameters.biomeDistortion * 0.5;
                
                const dx = x - seed.x;
                const dy = y - seed.y;
                const distance = Math.sqrt(dx * dx + dy * dy) + noiseDistortion;
                
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestBiome = seed.type;
                }
            });
            
            return closestBiome;
        };
        
        // Track biome distribution to ensure variety
        const biomeCount = { desert: 0, arid: 0, temperate: 0, tropical: 0, rainforest: 0 };
        const totalCells = gridSize * gridSize;
        
        for (let x = 0; x < gridSize; x++) {
            climateMap[x] = [];
            for (let y = 0; y < gridSize; y++) {
                // Generate organic biome using Voronoi-like approach
                const climateType = generateOrganicBiome(x, y);
                
                // Generate elevation and moisture for this biome using noise parameters
                const elevation = 
                    noise2D(x, y, this.noiseParameters.noiseScale, seeds[0]) * this.noiseParameters.noiseAmplitude * 0.5 + 
                    noise2D(x, y, this.noiseParameters.noiseScale * 0.5, seeds[1]) * this.noiseParameters.noiseAmplitude * 0.3;
                const moisture = 
                    noise2D(x + 50, y + 50, this.noiseParameters.noiseScale * 0.75, seeds[2]) * this.noiseParameters.noiseAmplitude * 0.4 + 
                    noise2D(x + 100, y + 100, this.noiseParameters.noiseScale * 0.375, seeds[3]) * this.noiseParameters.noiseAmplitude * 0.3;
                
                // Set biome properties based on type
                let foodMultiplier, biomeColor;
                switch (climateType) {
                    case 'rainforest':
                        foodMultiplier = 2.2;
                        biomeColor = { r: 35, g: 155, b: 86 };
                        break;
                    case 'tropical':
                        foodMultiplier = 1.8;
                        biomeColor = { r: 72, g: 201, b: 176 };
                        break;
                    case 'temperate':
                        foodMultiplier = 1.0;
                        biomeColor = { r: 130, g: 224, b: 170 };
                        break;
                    case 'arid':
                        foodMultiplier = 0.5;
                        biomeColor = { r: 248, g: 196, b: 113 };
                        break;
                    case 'desert':
                    default:
                        foodMultiplier = 0.2;
                        biomeColor = { r: 244, g: 208, b: 63 };
                        break;
                }
                
                // Track biome distribution
                biomeCount[climateType]++;
                
                // Add temperature variation based on elevation and latitude
                const latitude = (y / gridSize - 0.5) * 2; // -1 to 1
                const temperatureBase = this.globalTemperature - (Math.abs(latitude) * 12) - (elevation * 6);
                
                climateMap[x][y] = {
                    type: climateType,
                    foodMultiplier: foodMultiplier,
                    temperature: temperatureBase,
                    elevation: elevation,
                    moisture: moisture,
                    color: biomeColor
                };
            }
        }
        
        // Ensure minimum representation of each biome type (force diversity)
        const minBiomeCount = Math.floor(totalCells * 0.08); // At least 8% of each biome
        const biomeTypes = ['desert', 'arid', 'temperate', 'tropical', 'rainforest'];
        
        biomeTypes.forEach(biomeType => {
            if (biomeCount[biomeType] < minBiomeCount) {
                // Find cells to convert to this biome type
                const needed = minBiomeCount - biomeCount[biomeType];
                let converted = 0;
                
                for (let x = 0; x < gridSize && converted < needed; x++) {
                    for (let y = 0; y < gridSize && converted < needed; y++) {
                        // Convert cells that are over-represented
                        const currentType = climateMap[x][y].type;
                        if (biomeCount[currentType] > minBiomeCount * 1.5) {
                            // Convert this cell to the needed biome
                            let foodMultiplier, biomeColor;
                            switch (biomeType) {
                                case 'rainforest':
                                    foodMultiplier = 2.2;
                                    biomeColor = { r: 35, g: 155, b: 86 };
                                    break;
                                case 'tropical':
                                    foodMultiplier = 1.8;
                                    biomeColor = { r: 72, g: 201, b: 176 };
                                    break;
                                case 'temperate':
                                    foodMultiplier = 1.0;
                                    biomeColor = { r: 130, g: 224, b: 170 };
                                    break;
                                case 'arid':
                                    foodMultiplier = 0.5;
                                    biomeColor = { r: 248, g: 196, b: 113 };
                                    break;
                                case 'desert':
                                    foodMultiplier = 0.2;
                                    biomeColor = { r: 244, g: 208, b: 63 };
                                    break;
                            }
                            
                            climateMap[x][y].type = biomeType;
                            climateMap[x][y].foodMultiplier = foodMultiplier;
                            climateMap[x][y].color = biomeColor;
                            
                            biomeCount[currentType]--;
                            biomeCount[biomeType]++;
                            converted++;
                        }
                    }
                }
            }
        });
        
        // Debug: Log some sample values to check noise generation
        if (climateMap[5] && climateMap[5][5]) {
            const sample = climateMap[5][5];
            console.log('🔍 Sample biome values - Elevation:', sample.elevation.toFixed(3), 
                       'Moisture:', sample.moisture.toFixed(3), 'Type:', sample.type);
        }
        
        console.log('🌍 Generated climate map with biome distribution:', biomeCount);
        return climateMap;
    }
    
    getClimateMultiplier(climateType) {
        switch (climateType) {
            case 'rainforest': return 2.0;
            case 'tropical': return 1.5;
            case 'temperate': return 1.0;
            case 'arid': return 0.6;
            case 'desert': return 0.3;
            default: return 1.0;
        }
    }
    

    
    reset() {
        // Clear all organisms and food
        this.organisms = [];
        this.food = [];
        this.obstacles = [];
        
        // Reset statistics
        this.totalBorn = 0;
        this.totalDied = 0;
        this.currentGeneration = 0;
        this.populationHistory = [];
        this.generationHistory = [];
        
        // Respawn initial food
        this.spawnInitialFood();
    }
    
    applyTraitChanges(traitChanges) {
        // Apply trait changes to all existing organisms
        this.organisms.forEach(organism => {
            for (const [trait, value] of Object.entries(traitChanges)) {
                if (organism.traits.hasOwnProperty(trait)) {
                    organism.traits[trait] = value;
                }
            }
        });
    }
    
    addObstacle(x, y, width, height) {
        this.obstacles.push({
            x: x,
            y: y,
            width: width,
            height: height,
            type: 'wall'
        });
    }
    
    removeObstacles() {
        this.obstacles = [];
    }
    
    isPointInObstacle(x, y) {
        return this.obstacles.some(obstacle => {
            return x >= obstacle.x && 
                   x <= obstacle.x + obstacle.width &&
                   y >= obstacle.y && 
                   y <= obstacle.y + obstacle.height;
        });
    }
    
    getClimateAtPosition(x, y) {
        if (!this.climateMap) return null;
        
        const gridSize = this.manualGridSize || 20;
        const cellWidth = this.width / gridSize;
        const cellHeight = this.height / gridSize;
        
        // Convert pixel position to grid coordinates
        const gridX = Math.floor(x / cellWidth);
        const gridY = Math.floor(y / cellHeight);
        
        // Clamp to valid grid bounds
        const clampedX = Math.max(0, Math.min(gridSize - 1, gridX));
        const clampedY = Math.max(0, Math.min(gridSize - 1, gridY));
        
        return this.climateMap[clampedX] ? this.climateMap[clampedX][clampedY] : null;
    }

    findSafeSpawnLocation() {
        let attempts = 0;
        while (attempts < 50) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            
            if (!this.isPointInObstacle(x, y)) {
                // Check if too close to other organisms
                const tooClose = this.organisms.some(organism => {
                    const dx = organism.x - x;
                    const dy = organism.y - y;
                    return Math.sqrt(dx * dx + dy * dy) < 20;
                });
                
                if (!tooClose) {
                    return { x, y };
                }
            }
            attempts++;
        }
        
        // Fallback to random location
        return {
            x: Math.random() * this.width,
            y: Math.random() * this.height
        };
    }
    
    exportData() {
        return {
            timestamp: new Date().toISOString(),
            statistics: this.getStatistics(),
            populationHistory: this.populationHistory.slice(),
            generationHistory: this.generationHistory.slice(),
            organisms: this.organisms.map(o => o.getDisplayInfo()),
            environment: {
                width: this.width,
                height: this.height,
                foodSpawnRate: this.foodSpawnRate,
                maxFood: this.maxFood,
                mutationRate: this.mutationRate,
                carryingCapacity: this.carryingCapacity
            }
        };
    }
    
    regenerateClimateMap() {
        this.climateMap = this.generateClimateMap();
        this.clearFood();
        this.spawnInitialFood();
    }
    
    setBiomeFoodDensity(biomeType, density) {
        // Initialize biome food densities if they don't exist
        if (!this.biomeFoodDensities) {
            this.biomeFoodDensities = {
                desert: 0.3,
                arid: 0.6,
                temperate: 1.0,
                tropical: 1.4,
                rainforest: 1.8
            };
        }
        
        // Update the specific biome food density
        this.biomeFoodDensities[biomeType] = density;
        
        // Regenerate food with new densities
        this.clearFood();
        this.spawnInitialFood();
        
        console.log(`🍃 Updated ${biomeType} food density to ${density}x`);
    }
    
    clearFood() {
        this.food = [];
    }
    
    setGridSize(gridSize) {
        this.manualGridSize = Math.max(10, Math.min(50, Math.round(gridSize)));
        
        // Calculate new world dimensions based on grid size
        // Base dimensions: 800x600 for grid size 20
        // Scale world size proportionally with grid size
        const baseGridSize = 20;
        const scaleFactor = this.manualGridSize / baseGridSize;
        const newWidth = Math.round(800 * scaleFactor);
        const newHeight = Math.round(600 * scaleFactor);
        
        // Update world dimensions
        this.width = newWidth;
        this.height = newHeight;
        
        console.log(`🔧 Grid size set to ${this.manualGridSize}, world resized to ${newWidth}x${newHeight}`);
        
        // Regenerate climate map with new grid size and dimensions
        this.regenerateClimateMap();
        
        // Notify simulation of world size change (if simulation exists)
        if (this.simulation && this.simulation.graphics) {
            this.simulation.graphics.resizeCanvas(newWidth, newHeight);
        }
    }
    
    setNoiseParameters(params) {
        if (params.noiseScale !== undefined) {
            this.noiseScale = params.noiseScale;
        }
        if (params.noiseAmplitude !== undefined) {
            this.noiseAmplitude = params.noiseAmplitude;
        }
        if (params.biomeDistortion !== undefined) {
            this.biomeDistortion = params.biomeDistortion;
        }
        console.log(`🌊 Updated noise parameters:`, params);
    }
}

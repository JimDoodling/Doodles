// Simulation Class - Main simulation engine and controller

class Simulation {
    constructor(canvasId, width = 800, height = 600) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = width;
        this.height = height;
        
        // Set canvas size
        this.canvas.width = width;
        this.canvas.height = height;
        
        // Initialize environment
        this.environment = new Environment(width, height);
        
        // Set reference to simulation in environment for callbacks
        this.environment.simulation = this;
        
        // Simulation state
        this.isRunning = false;
        this.isPaused = false;
        this.speed = 5;
        this.frameCount = 0;
        this.lastUpdate = 0;
        this.targetFPS = 60;
        this.actualFPS = 0;
        
        // FPS monitoring and famine system
        this.fpsHistory = [];
        this.fpsHistorySize = 30; // Track last 30 frames for smooth averaging
        this.lastFrameTime = performance.now();
        this.famineActive = false;
        this.famineMultiplier = 0.2; // 80% reduction = 20% remaining
        this.normalFoodMultiplier = 1.0;
        this.fpsFamineEnabled = true; // Toggle for FPS famine system
        
        // Parameters that can be adjusted in real-time
        this.parameters = {
            initialPopulation: 30,
            carryingCapacity: 800,
            moveSpeed: 1.2,
            energyEfficiency: 1.5,
            reproductionRate: 0.08,
            lifespan: 600,
            foodAbundance: 2.0,
            mutationRate: 0.02
        };
        
        // Visual settings
        this.showTrails = false;
        this.showStats = true;
        this.showFood = true;
        this.showEnergy = false;
        this.colorMode = 'species'; // species, energy, age, generation
        
        // Initialize graphics renderer
        this.graphics = new Graphics(this.ctx, width, height);
        
        // Statistics tracker
        this.statistics = new Statistics();
        
        // Bind animation loop
        this.animationLoop = this.animationLoop.bind(this);
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.isPaused = false;
            this.lastUpdate = performance.now();
            this.animationLoop = this.animationLoop.bind(this);
            requestAnimationFrame(this.animationLoop);
        }
    }
    
    pause() {
        this.isPaused = !this.isPaused;
    }
    
    stop() {
        this.isRunning = false;
        this.isPaused = false;
    }
    
    reset() {
        this.stop();
        this.environment.reset();
        this.frameCount = 0;
        this.statistics.reset();
        
        // Respawn initial population
        this.spawnInitialPopulation();
        
        // Clear canvas
        this.graphics.clear();
    }
    
    step() {
        if (!this.isPaused) {
            this.pause();
        }
        this.updateSimulation();
        this.render();
    }
    
    animationLoop(currentTime) {
        if (!this.isRunning) return;
        
        const deltaTime = currentTime - this.lastUpdate;
        const targetFrameTime = 1000 / this.targetFPS;
        
        // Update FPS calculation and monitoring
        const currentFPS = 1000 / (currentTime - this.lastFrameTime);
        this.lastFrameTime = currentTime;
        
        // Add to FPS history for smoothing
        this.fpsHistory.push(currentFPS);
        if (this.fpsHistory.length > this.fpsHistorySize) {
            this.fpsHistory.shift();
        }
        
        // Calculate average FPS
        this.actualFPS = this.fpsHistory.reduce((sum, fps) => sum + fps, 0) / this.fpsHistory.length;
        
        // Update famine system based on FPS
        this.updateFamineSystem();
        
        if (deltaTime >= targetFrameTime / this.speed) {
            if (!this.isPaused) {
                this.updateSimulation();
            }
            this.render();
            this.lastUpdate = currentTime;
        }
        
        requestAnimationFrame(this.animationLoop);
    }
    
    updateFamineSystem() {
        // Only start monitoring after we have enough FPS data
        if (this.fpsHistory.length < 10) return;
        
        const currentFPS = this.actualFPS;
        
        // Only apply FPS famine system if enabled
        if (this.fpsFamineEnabled) {
            // Trigger famine if FPS drops below 24
            if (!this.famineActive && currentFPS < 24) {
                this.famineActive = true;
                console.log(`🔥 FAMINE TRIGGERED: FPS dropped to ${currentFPS.toFixed(1)} (below 24). Reducing food abundance by 80%.`);
                
                // Apply famine to environment
                this.applyFamineToEnvironment();
            }
            // End famine if FPS recovers to 60 or above
            else if (this.famineActive && currentFPS >= 60) {
                this.famineActive = false;
                console.log(`🌱 FAMINE ENDED: FPS recovered to ${currentFPS.toFixed(1)} (60+). Food abundance restored.`);
                
                // Restore normal food abundance
                this.restoreNormalFoodAbundance();
            }
        }
        // If FPS famine system is disabled but famine is active, end it immediately
        else if (this.famineActive) {
            this.famineActive = false;
            console.log(`🌱 FAMINE ENDED: FPS famine system disabled. Food abundance restored.`);
            this.restoreNormalFoodAbundance();
        }
    }
    
    applyFamineToEnvironment() {
        // Reduce existing food by 80%
        const foodToRemove = Math.floor(this.environment.food.length * 0.8);
        for (let i = 0; i < foodToRemove; i++) {
            if (this.environment.food.length > 0) {
                this.environment.food.splice(Math.floor(Math.random() * this.environment.food.length), 1);
            }
        }
        
        // Set famine multiplier for future food spawning
        this.environment.famineMultiplier = this.famineMultiplier;
    }
    
    restoreNormalFoodAbundance() {
        // Restore normal food spawning rate
        this.environment.famineMultiplier = this.normalFoodMultiplier;
        
        // Gradually restore food levels over time (let natural spawning handle it)
        // This prevents sudden food abundance spikes
    }
    
    updateSimulation() {
        try {
            // Apply current parameters to environment
            this.environment.setParameters({
                foodAbundance: this.parameters.foodAbundance,
                mutationRate: this.parameters.mutationRate,
                carryingCapacity: this.parameters.carryingCapacity
            });
            
            // Apply trait changes to existing organisms
            const traitChanges = {
                speed: this.parameters.moveSpeed,
                energyEfficiency: this.parameters.energyEfficiency,
                lifespan: this.parameters.lifespan
            };
            
            // Update environment
            this.environment.update();
            
            // Update statistics
            this.statistics.update(this.environment);
            
            this.frameCount++;
            
            // Auto-spawn organisms if population gets too low
            if (this.environment.organisms.length < 5 && this.frameCount % 60 === 0) {
                this.spawnOrganisms(5);
            }
        } catch (error) {
            console.error('Error in simulation update:', error);
            // Don't crash the simulation, just log the error
        }
    }
    
    render() {
        try {
            // Clear canvas
            this.graphics.clear();
            
            // Draw climate background
            this.graphics.renderClimateBackground(this.environment);
            
            // Draw environment elements
            if (this.showFood) {
                this.graphics.drawFood(this.environment.food);
            }
            
            // Draw organisms
            this.graphics.drawOrganisms(this.environment.organisms, {
                colorMode: this.colorMode,
                showEnergy: this.showEnergy,
                showTrails: this.showTrails
            });
            
            // Draw obstacles
            this.graphics.drawObstacles(this.environment.obstacles);
            
            // Draw UI overlays
            if (this.showStats) {
                this.graphics.drawSimulationStats(this.environment.getStatistics(), {
                    fps: Math.round(this.actualFPS),
                    frame: this.frameCount,
                    speed: this.speed
                });
            }
        } catch (error) {
            console.error('Error in rendering:', error);
            // Don't crash the simulation, just log the error
        }
    }
    
    spawnInitialPopulation() {
        const count = this.parameters.initialPopulation;
        this.spawnOrganisms(count);
    }
    
    spawnOrganisms(count) {
        for (let i = 0; i < count; i++) {
            const location = this.environment.findSafeSpawnLocation();
            const traits = {
                speed: this.parameters.moveSpeed * (0.8 + Math.random() * 0.4),
                energyEfficiency: this.parameters.energyEfficiency * (0.8 + Math.random() * 0.4),
                lifespan: this.parameters.lifespan * (0.8 + Math.random() * 0.4),
                reproductionThreshold: 80 + Math.random() * 40
            };
            
            this.environment.addOrganism(location.x, location.y, traits);
        }
    }
    
    spawnMatingScenario() {
        // Clear existing organisms
        this.environment.organisms = [];
        
        // Define distinct organism types with different characteristics
        const organismTypes = [
            {
                name: 'Red Carnivores',
                traits: {
                    primaryColor: '#ff4444',
                    dietType: 'carnivore',
                    bodyShape: 'circle',
                    bodySize: 8,
                    reproductionThreshold: 60,
                    matingEnergyCost: 0.25, // 25% energy cost for mating
                    reproductionType: 'sexual'
                }
            },
            {
                name: 'Blue Herbivores',
                traits: {
                    primaryColor: '#4444ff',
                    dietType: 'herbivore',
                    bodyShape: 'oval',
                    bodySize: 6,
                    reproductionThreshold: 50,
                    matingEnergyCost: 0.20, // 20% energy cost for mating
                    reproductionType: 'sexual'
                }
            },
            {
                name: 'Green Omnivores',
                traits: {
                    primaryColor: '#44ff44',
                    dietType: 'omnivore',
                    bodyShape: 'triangle',
                    bodySize: 7,
                    reproductionThreshold: 55,
                    matingEnergyCost: 0.30, // 30% energy cost for mating
                    reproductionType: 'sexual'
                }
            },
            {
                name: 'Yellow Flocking',
                traits: {
                    primaryColor: '#ffff44',
                    dietType: 'herbivore',
                    bodyShape: 'hexagon',
                    bodySize: 5,
                    reproductionThreshold: 45,
                    matingEnergyCost: 0.35, // 35% energy cost for mating
                    reproductionType: 'sexual',
                    hasFlocking: true,
                    flockingStrength: 0.8,
                    flockingRange: 60
                }
            }
        ];
        
        // Spawn 4 of each organism type in very tight clusters
        organismTypes.forEach((type, typeIndex) => {
            // Calculate cluster center position
            const clusterX = 200 + (typeIndex % 2) * 200;
            const clusterY = 200 + Math.floor(typeIndex / 2) * 150;
            
            for (let i = 0; i < 4; i++) {
                // Position organisms very close together within cluster (within 8 pixels for immediate mating)
                const angle = (i / 4) * Math.PI * 2;
                const distance = 3 + Math.random() * 5; // 3-8 pixels from center (very close)
                const x = clusterX + Math.cos(angle) * distance;
                const y = clusterY + Math.sin(angle) * distance;
                
                // Create organism with high energy and satiation for immediate mating
                const organism = this.environment.addOrganism(x, y, type.traits);
                
                // Set optimal conditions for immediate mating
                organism.energy = organism.maxEnergy; // Full energy
                organism.satiation = 95; // Very well-fed (well above safety threshold)
                organism.age = 60; // Mature enough to mate
                organism.reproductionCooldown = 0; // Ready to mate immediately
                organism.state = 'seeking_mate'; // Force seeking mate state
                
                console.log(`Spawned ${type.name} organism ${i+1}/4 at (${Math.round(x)}, ${Math.round(y)}) with ${Math.round(organism.traits.matingEnergyCost * 100)}% mating cost, energy: ${Math.round(organism.energy)}`);
            }
        });
        
        console.log(`🧬 MATING SCENARIO: Spawned 16 organisms (4 of each type) ready for immediate mating!`);
        console.log(`📊 Mating energy costs: Red=25%, Blue=20%, Green=30%, Yellow=35%`);
    }
    
    setParameter(name, value) {
        if (this.parameters.hasOwnProperty(name)) {
            this.parameters[name] = value;
            
            // Handle special cases
            switch (name) {
                case 'initialPopulation':
                    // Only affects new simulations
                    break;
                case 'carryingCapacity':
                    this.environment.carryingCapacity = value;
                    break;
                case 'foodAbundance':
                    this.environment.foodSpawnRate = value;
                    this.environment.maxFood = Math.floor(100 * value);
                    break;
                case 'mutationRate':
                    this.environment.mutationRate = value;
                    break;
            }
        }
    }
    
    getParameter(name) {
        return this.parameters[name];
    }
    
    setSpeed(speed) {
        this.speed = Math.max(0.1, Math.min(10, speed));
    }
    
    setVisualMode(mode) {
        this.colorMode = mode;
    }
    
    toggleTrails() {
        this.showTrails = !this.showTrails;
    }
    
    toggleFood() {
        this.showFood = !this.showFood;
    }
    
    toggleEnergy() {
        this.showEnergy = !this.showEnergy;
    }
    
    addObstacle(x, y, width, height) {
        this.environment.addObstacle(x, y, width, height);
    }
    
    removeObstacles() {
        this.environment.removeObstacles();
    }
    
    getStatistics() {
        return this.environment.getStatistics();
    }
    
    getPopulationHistory() {
        return this.environment.populationHistory;
    }
    
    getGenerationHistory() {
        return this.environment.generationHistory;
    }
    
    exportData() {
        return {
            ...this.environment.exportData(),
            parameters: { ...this.parameters },
            simulationInfo: {
                frameCount: this.frameCount,
                speed: this.speed,
                isRunning: this.isRunning,
                isPaused: this.isPaused
            }
        };
    }
    
    importData(data) {
        this.stop();
        
        // Restore parameters
        if (data.parameters) {
            this.parameters = { ...this.parameters, ...data.parameters };
        }
        
        // Restore environment state
        if (data.environment) {
            this.environment.setParameters(data.environment);
        }
        
        // Restore organisms (simplified - create new ones with same traits)
        if (data.organisms) {
            this.environment.reset();
            data.organisms.forEach(orgData => {
                const location = this.environment.findSafeSpawnLocation();
                const traits = {
                    speed: parseFloat(orgData.traits.speed),
                    energyEfficiency: parseFloat(orgData.traits.energyEfficiency),
                    lifespan: parseInt(orgData.traits.lifespan),
                    size: parseFloat(orgData.traits.size),
                    generation: orgData.generation
                };
                
                const organism = this.environment.addOrganism(location.x, location.y, traits);
                organism.age = orgData.age;
                organism.energy = orgData.energy;
            });
        }
        
        // Restore simulation state
        if (data.simulationInfo) {
            this.speed = data.simulationInfo.speed || this.speed;
        }
    }
    
    // Event handlers for mouse interaction
    handleMouseClick(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        // Spawn organism at click location
        if (event.shiftKey) {
            this.environment.addOrganism(x, y);
        }
        // Add food at click location
        else if (event.ctrlKey) {
            this.environment.food.push({
                x: x,
                y: y,
                size: 3,
                energy: 20,
                type: 'normal',
                age: 0,
                maxAge: 1000
            });
        }
    }
    
    handleMouseMove(event) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouseX = event.clientX - rect.left;
        this.mouseY = event.clientY - rect.top;
    }
    
    // Preset configurations
    loadPreset(presetName) {
        const presets = {
            default: {
                initialPopulation: 50,
                carryingCapacity: 200,
                moveSpeed: 1.5,
                energyEfficiency: 1.2,
                reproductionRate: 0.05,
                lifespan: 500,
                foodAbundance: 1.2,
                mutationRate: 0.02
            },
            fastEvolution: {
                initialPopulation: 30,
                carryingCapacity: 100,
                moveSpeed: 2.0,
                energyEfficiency: 1.0,
                reproductionRate: 0.08,
                lifespan: 300,
                foodAbundance: 1.0,
                mutationRate: 0.05
            },
            survival: {
                initialPopulation: 20,
                carryingCapacity: 50,
                moveSpeed: 1.2,
                energyEfficiency: 1.4,
                reproductionRate: 0.04,
                lifespan: 800,
                foodAbundance: 0.8,
                mutationRate: 0.01
            },
            paradise: {
                initialPopulation: 100,
                carryingCapacity: 500,
                moveSpeed: 2.0,
                energyEfficiency: 1.5,
                reproductionRate: 0.1,
                lifespan: 1000,
                foodAbundance: 2.0,
                mutationRate: 0.03
            }
        };
        
        const preset = presets[presetName];
        if (preset) {
            this.parameters = { ...preset };
            this.reset();
            this.spawnInitialPopulation();
        }
    }
}

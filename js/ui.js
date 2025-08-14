// UI Class - Handles user interface interactions and updates

class UI {
    constructor(simulation) {
        this.simulation = simulation;
        this.elements = {};
        this.isInitialized = false;
        
        // Bind methods
        this.updateDisplay = this.updateDisplay.bind(this);
        this.handleParameterChange = this.handleParameterChange.bind(this);
        this.handleDisplayScaleChange = this.handleDisplayScaleChange.bind(this);
        this.handleBiomeFoodChange = this.handleBiomeFoodChange.bind(this);
        this.handleNoiseParameterChange = this.handleNoiseParameterChange.bind(this);
        this.regenerateClimate = this.regenerateClimate.bind(this);
        this.initializeDraggablePanel = this.initializeDraggablePanel.bind(this);
        
        this.initializeElements();
        this.setupEventListeners();
        this.loadAllSettings(); // Load saved settings on initialization
        this.startUpdateLoop();
    }
    
    initializeElements() {
        // Control buttons
        this.elements.playPauseBtn = document.getElementById('playPauseBtn');
        this.elements.resetBtn = document.getElementById('resetBtn');
        this.elements.stepBtn = document.getElementById('stepBtn');
        this.elements.fullscreenBtn = document.getElementById('fullscreenBtn');
        this.elements.speedSlider = document.getElementById('speedSlider');
        
        // Statistics displays
        this.elements.populationCount = document.getElementById('populationCount');
        this.elements.generationCount = document.getElementById('generationCount');
        this.elements.averageAge = document.getElementById('averageAge');
        this.elements.foodCount = document.getElementById('foodCount');
        
        // Parameter controls
        this.elements.initialPopulation = document.getElementById('initialPopulation');
        this.elements.carryingCapacity = document.getElementById('carryingCapacity');
        this.elements.moveSpeed = document.getElementById('moveSpeed');
        this.elements.energyEfficiency = document.getElementById('energyEfficiency');
        this.elements.reproductionRate = document.getElementById('reproductionRate');
        this.elements.lifespan = document.getElementById('lifespan');
        this.elements.foodAbundance = document.getElementById('foodAbundance');
        this.elements.mutationRate = document.getElementById('mutationRate');
        
        // Environmental controls
        this.elements.climateVariation = document.getElementById('climateVariation');
        this.elements.temperature = document.getElementById('temperature');
        this.elements.seasonality = document.getElementById('seasonality');
        this.elements.weatherIntensity = document.getElementById('weatherIntensity');
        this.elements.predatorPressure = document.getElementById('predatorPressure');
        this.elements.diseaseRate = document.getElementById('diseaseRate');
        this.elements.migrationRate = document.getElementById('migrationRate');
        this.elements.resourceCompetition = document.getElementById('resourceCompetition');
        
        // New advanced controls
        this.elements.displayScale = document.getElementById('displayScale');
        this.elements.worldWidth = document.getElementById('worldWidth');
        this.elements.worldHeight = document.getElementById('worldHeight');
        this.elements.lockAspectRatio = document.getElementById('lockAspectRatio');
        this.elements.desertFood = document.getElementById('desertFood');
        this.elements.aridFood = document.getElementById('aridFood');
        this.elements.temperateFood = document.getElementById('temperateFood');
        this.elements.tropicalFood = document.getElementById('tropicalFood');
        this.elements.rainforestFood = document.getElementById('rainforestFood');
        
        // Aspect ratio state
        this.aspectRatioLocked = true;
        this.currentAspectRatio = 800 / 600;
        
        // Floating panel elements
        this.elements.floatingPanel = document.getElementById('floatingControlPanel');
        this.elements.panelHeader = document.getElementById('panelHeader');
        this.elements.minimizeBtn = document.getElementById('minimizeBtn');
        this.elements.panelContent = document.getElementById('panelContent');
        
        // Initialize draggable panel
        this.initializeDraggablePanel();
        
        // Noise controls
        this.elements.noiseScale = document.getElementById('noiseScale');
        this.elements.noiseAmplitude = document.getElementById('noiseAmplitude');
        this.elements.biomeDistortion = document.getElementById('biomeDistortion');
        this.elements.regenerateClimate = document.getElementById('regenerateClimate');
        
        // Value displays
        this.elements.initialPopulationValue = document.getElementById('initialPopulationValue');
        this.elements.carryingCapacityValue = document.getElementById('carryingCapacityValue');
        this.elements.moveSpeedValue = document.getElementById('moveSpeedValue');
        this.elements.energyEfficiencyValue = document.getElementById('energyEfficiencyValue');
        this.elements.reproductionRateValue = document.getElementById('reproductionRateValue');
        this.elements.lifespanValue = document.getElementById('lifespanValue');
        this.elements.foodAbundanceValue = document.getElementById('foodAbundanceValue');
        this.elements.mutationRateValue = document.getElementById('mutationRateValue');
        
        // Environmental value displays
        this.elements.climateVariationValue = document.getElementById('climateVariationValue');
        this.elements.temperatureValue = document.getElementById('temperatureValue');
        this.elements.seasonalityValue = document.getElementById('seasonalityValue');
        this.elements.weatherIntensityValue = document.getElementById('weatherIntensityValue');
        this.elements.predatorPressureValue = document.getElementById('predatorPressureValue');
        this.elements.diseaseRateValue = document.getElementById('diseaseRateValue');
        this.elements.migrationRateValue = document.getElementById('migrationRateValue');
        this.elements.resourceCompetitionValue = document.getElementById('resourceCompetitionValue');
        
        // Noise value displays
        this.elements.noiseScaleValue = document.getElementById('noiseScaleValue');
        this.elements.noiseAmplitudeValue = document.getElementById('noiseAmplitudeValue');
        this.elements.biomeDistortionValue = document.getElementById('biomeDistortionValue');
        
        // Preset buttons
        this.elements.presetButtons = document.querySelectorAll('.preset-btn');
        
        // Save/Load buttons
        this.elements.saveBtn = document.getElementById('saveBtn');
        this.elements.loadBtn = document.getElementById('loadBtn');
        this.elements.exportBtn = document.getElementById('exportBtn');
        
        // Graph canvas
        this.elements.graphCanvas = document.getElementById('graphCanvas');
        
        this.isInitialized = true;
    }
    
    setupEventListeners() {
        // Control buttons
        this.elements.playPauseBtn?.addEventListener('click', () => {
            if (this.simulation.isRunning && !this.simulation.isPaused) {
                this.simulation.pause();
                this.elements.playPauseBtn.textContent = '▶️ Resume';
                this.elements.playPauseBtn.classList.remove('primary');
            } else if (this.simulation.isPaused) {
                this.simulation.pause();
                this.elements.playPauseBtn.textContent = '⏸️ Pause';
                this.elements.playPauseBtn.classList.add('primary');
            } else {
                this.simulation.start();
                this.elements.playPauseBtn.textContent = '⏸️ Pause';
                this.elements.playPauseBtn.classList.add('primary');
            }
        });
        
        this.elements.resetBtn?.addEventListener('click', () => {
            this.simulation.reset();
            this.elements.playPauseBtn.textContent = '▶️ Start';
            this.elements.playPauseBtn.classList.remove('primary');
        });
        
        // FPS Famine toggle handler
        const fpsFamineToggle = document.getElementById('fpsFamineEnabled');
        if (fpsFamineToggle) {
            fpsFamineToggle.addEventListener('change', (e) => {
                this.simulation.fpsFamineEnabled = e.target.checked;
                console.log(`FPS Famine System ${e.target.checked ? 'enabled' : 'disabled'}`);
            });
        }
        
        // Mating Scenario button handler
        const matingScenarioBtn = document.getElementById('matingScenarioBtn');
        if (matingScenarioBtn) {
            matingScenarioBtn.addEventListener('click', () => {
                this.simulation.spawnMatingScenario();
                // Start the simulation if it's not running
                if (!this.simulation.isRunning) {
                    this.simulation.start();
                    this.elements.playPauseBtn.textContent = '⏸️ Pause';
                    this.elements.playPauseBtn.classList.add('primary');
                }
            });
        }
        
        this.elements.stepBtn?.addEventListener('click', () => {
            this.simulation.step();
        });
        
        this.elements.speedSlider?.addEventListener('input', (e) => {
            this.simulation.setSpeed(parseFloat(e.target.value));
        });
        
        // Fullscreen toggle
        this.elements.fullscreenBtn?.addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        // Parameter sliders
        const parameterSliders = [
            'initialPopulation', 'carryingCapacity', 'moveSpeed', 'energyEfficiency',
            'reproductionRate', 'lifespan', 'foodAbundance', 'mutationRate'
        ];
        
        // Environmental parameter sliders
        const environmentalSliders = [
            'climateVariation', 'temperature', 'seasonality', 'weatherIntensity',
            'predatorPressure', 'diseaseRate', 'migrationRate', 'resourceCompetition'
        ];
        
        // Noise parameter sliders
        const noiseSliders = [
            'noiseScale', 'noiseAmplitude', 'biomeDistortion', 'gridSize'
        ];
        
        parameterSliders.forEach(param => {
            const slider = this.elements[param];
            const numberInput = document.getElementById(param + 'Input');
            
            if (slider) {
                slider.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    this.handleParameterChange(param, value);
                    if (numberInput) numberInput.value = value;
                });
            }
            
            if (numberInput) {
                numberInput.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    if (!isNaN(value)) {
                        this.handleParameterChange(param, value);
                        if (slider) slider.value = value;
                    }
                });
            }
        });
        
        // Environmental parameter sliders
        environmentalSliders.forEach(param => {
            const slider = this.elements[param];
            const numberInput = document.getElementById(param + 'Input');
            
            if (slider) {
                slider.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    this.handleEnvironmentalParameterChange(param, value);
                    if (numberInput) numberInput.value = value;
                });
            }
            
            if (numberInput) {
                numberInput.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    if (!isNaN(value)) {
                        this.handleEnvironmentalParameterChange(param, value);
                        if (slider) slider.value = value;
                    }
                });
            }
        });
        
        // Noise parameter sliders
        noiseSliders.forEach(param => {
            const slider = this.elements[param];
            const numberInput = document.getElementById(param + 'Input');
            
            if (slider) {
                slider.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    this.handleNoiseParameterChange(param, value);
                    if (numberInput) numberInput.value = value;
                });
            }
            
            if (numberInput) {
                numberInput.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    if (!isNaN(value)) {
                        this.handleNoiseParameterChange(param, value);
                        if (slider) slider.value = value;
                    }
                });
            }
        });
        
        // Regenerate climate button
        this.elements.regenerateClimate?.addEventListener('click', () => {
            this.regenerateClimate();
        });
        
        // Display scale control
        const displayScaleInput = document.getElementById('displayScaleInput');
        this.elements.displayScale?.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            this.handleDisplayScaleChange(value);
            if (displayScaleInput) displayScaleInput.value = value;
        });
        
        if (displayScaleInput) {
            displayScaleInput.addEventListener('input', (e) => {
                const value = parseFloat(e.target.value);
                if (!isNaN(value)) {
                    this.handleDisplayScaleChange(value);
                    if (this.elements.displayScale) this.elements.displayScale.value = value;
                }
            });
        }
        
        // World size controls
        const worldWidthInput = document.getElementById('worldWidthInput');
        this.elements.worldWidth?.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            this.handleWorldSizeChange('width', value);
            if (worldWidthInput) worldWidthInput.value = value;
        });
        
        if (worldWidthInput) {
            worldWidthInput.addEventListener('input', (e) => {
                const value = parseInt(e.target.value);
                if (!isNaN(value)) {
                    this.handleWorldSizeChange('width', value);
                    if (this.elements.worldWidth) this.elements.worldWidth.value = value;
                }
            });
        }
        
        const worldHeightInput = document.getElementById('worldHeightInput');
        this.elements.worldHeight?.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            this.handleWorldSizeChange('height', value);
            if (worldHeightInput) worldHeightInput.value = value;
        });
        
        if (worldHeightInput) {
            worldHeightInput.addEventListener('input', (e) => {
                const value = parseInt(e.target.value);
                if (!isNaN(value)) {
                    this.handleWorldSizeChange('height', value);
                    if (this.elements.worldHeight) this.elements.worldHeight.value = value;
                }
            });
        }
        
        // Aspect ratio lock toggle
        this.elements.lockAspectRatio?.addEventListener('click', () => {
            this.toggleAspectRatioLock();
        });
        
        // Biome food density controls
        const biomeFoodSliders = [
            'desertFood', 'aridFood', 'temperateFood', 'tropicalFood', 'rainforestFood'
        ];
        
        biomeFoodSliders.forEach(param => {
            const slider = this.elements[param];
            const numberInput = document.getElementById(param + 'Input');
            
            if (slider) {
                slider.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    this.handleBiomeFoodChange(param, value);
                    if (numberInput) numberInput.value = value;
                });
            }
            
            if (numberInput) {
                numberInput.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    if (!isNaN(value)) {
                        this.handleBiomeFoodChange(param, value);
                        if (slider) slider.value = value;
                    }
                });
            }
        });
        
        // Panel minimize button
        this.elements.minimizeBtn?.addEventListener('click', () => {
            this.togglePanelMinimize();
        });
        
        // Save settings button
        this.elements.saveSettings = document.getElementById('saveSettings');
        this.elements.saveSettings?.addEventListener('click', () => {
            this.saveAllSettings();
        });
        
        // Preset buttons
        this.elements.presetButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const preset = e.target.dataset.preset;
                this.loadPreset(preset);
                
                // Visual feedback
                this.elements.presetButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                setTimeout(() => {
                    e.target.classList.remove('active');
                }, 2000);
            });
        });
        
        // Save/Load buttons
        this.elements.saveBtn?.addEventListener('click', () => {
            this.saveSimulationState();
        });
        
        this.elements.loadBtn?.addEventListener('click', () => {
            this.loadSimulationState();
        });
        
        this.elements.exportBtn?.addEventListener('click', () => {
            this.exportSimulationData();
        });
        
        // Canvas mouse interactions
        const canvas = document.getElementById('simulationCanvas');
        if (canvas) {
            canvas.addEventListener('click', (e) => {
                this.simulation.handleMouseClick(e);
            });
            
            canvas.addEventListener('mousemove', (e) => {
                this.simulation.handleMouseMove(e);
            });
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    }
    
    handleParameterChange(parameter, value) {
        this.simulation.setParameter(parameter, value);
        this.updateValueDisplay(parameter, value);
    }
    
    handleEnvironmentalParameterChange(param, value) {
        // Update the display
        this.updateEnvironmentalValueDisplay(param, value);
        
        // Apply environmental parameter to simulation
        const environmentParams = {};
        environmentParams[param] = value;
        
        if (this.simulation && this.simulation.environment) {
            this.simulation.environment.setParameters(environmentParams);
        }
    }
    
    updateValueDisplay(parameter, value) {
        const displayElement = this.elements[parameter + 'Value'];
        if (displayElement) {
            if (parameter === 'reproductionRate' || parameter === 'mutationRate') {
                displayElement.textContent = value.toFixed(3);
            } else if (parameter === 'moveSpeed' || parameter === 'energyEfficiency' || parameter === 'foodAbundance') {
                displayElement.textContent = value.toFixed(1);
            } else {
                displayElement.textContent = Math.round(value);
            }
        }
    }
    
    updateEnvironmentalValueDisplay(parameter, value) {
        const displayElement = this.elements[parameter + 'Value'];
        if (displayElement) {
            if (parameter === 'temperature') {
                displayElement.textContent = value.toFixed(1) + '°C';
            } else if (parameter === 'climateVariation' || parameter === 'seasonality' || 
                       parameter === 'weatherIntensity' || parameter === 'predatorPressure' || 
                       parameter === 'diseaseRate' || parameter === 'migrationRate' || 
                       parameter === 'resourceCompetition') {
                displayElement.textContent = value.toFixed(2);
            } else {
                displayElement.textContent = value.toFixed(1);
            }
        }
    }
    
    handleNoiseParameterChange(param, value) {
        // Update the display
        this.updateNoiseValueDisplay(param, value);
        
        if (this.simulation && this.simulation.environment) {
            // Handle grid size separately
            if (param === 'gridSize') {
                this.simulation.environment.setGridSize(value);
                
                // Update world size displays to reflect new dimensions
                const env = this.simulation.environment;
                if (this.elements.worldWidth) {
                    this.elements.worldWidth.value = env.width;
                    const widthDisplay = document.getElementById('worldWidthValue');
                    if (widthDisplay) {
                        widthDisplay.textContent = env.width + 'px';
                    }
                }
                if (this.elements.worldHeight) {
                    this.elements.worldHeight.value = env.height;
                    const heightDisplay = document.getElementById('worldHeightValue');
                    if (heightDisplay) {
                        heightDisplay.textContent = env.height + 'px';
                    }
                }
                
                // Update current aspect ratio
                this.currentAspectRatio = env.width / env.height;
                
            } else {
                // Apply other noise parameters
                const noiseParams = {};
                noiseParams[param] = value;
                this.simulation.environment.setNoiseParameters(noiseParams);
                // Regenerate climate map with new noise parameters
                this.simulation.environment.regenerateClimateMap();
            }
        }
    }
    
    updateNoiseValueDisplay(parameter, value) {
        const displayElement = this.elements[parameter + 'Value'];
        if (displayElement) {
            if (parameter === 'gridSize') {
                displayElement.textContent = Math.round(value);
            } else {
                displayElement.textContent = value.toFixed(1);
            }
        }
    }
    
    regenerateClimate() {
        if (this.simulation && this.simulation.environment) {
            this.simulation.environment.regenerateClimateMap();
            this.showNotification('🌍 Climate map regenerated!', 'success');
        }
    }
    
    handleDisplayScaleChange(value) {
        // Convert -3 to +3 range to actual zoom scale (0.125x to 8x)
        const actualScale = Math.pow(2, value);
        
        // Update display value
        const displayElement = document.getElementById('displayScaleValue');
        if (displayElement) {
            displayElement.textContent = actualScale.toFixed(2) + 'x';
        }
        
        // Apply display scale to graphics
        if (this.simulation && this.simulation.graphics) {
            this.simulation.graphics.setDisplayScale(actualScale);
        }
    }
    
    handleWorldSizeChange(dimension, value) {
        // Update display value
        const displayElement = document.getElementById(`world${dimension.charAt(0).toUpperCase() + dimension.slice(1)}Value`);
        if (displayElement) {
            displayElement.textContent = value + 'px';
        }
        
        // Handle aspect ratio locking
        if (this.aspectRatioLocked) {
            if (dimension === 'width') {
                const newHeight = Math.round(value / this.currentAspectRatio);
                this.elements.worldHeight.value = newHeight;
                document.getElementById('worldHeightValue').textContent = newHeight + 'px';
                this.resizeWorld(value, newHeight);
            } else {
                const newWidth = Math.round(value * this.currentAspectRatio);
                this.elements.worldWidth.value = newWidth;
                document.getElementById('worldWidthValue').textContent = newWidth + 'px';
                this.resizeWorld(newWidth, value);
            }
        } else {
            const width = dimension === 'width' ? value : parseInt(this.elements.worldWidth.value);
            const height = dimension === 'height' ? value : parseInt(this.elements.worldHeight.value);
            this.resizeWorld(width, height);
        }
    }
    
    toggleAspectRatioLock() {
        this.aspectRatioLocked = !this.aspectRatioLocked;
        const button = this.elements.lockAspectRatio;
        
        if (this.aspectRatioLocked) {
            // Update current aspect ratio
            const width = parseInt(this.elements.worldWidth.value);
            const height = parseInt(this.elements.worldHeight.value);
            this.currentAspectRatio = width / height;
            
            button.textContent = '🔒 Lock Aspect Ratio';
            button.classList.add('active');
            this.showNotification('🔒 Aspect ratio locked', 'info');
        } else {
            button.textContent = '🔓 Unlock Aspect Ratio';
            button.classList.remove('active');
            this.showNotification('🔓 Aspect ratio unlocked', 'info');
        }
    }
    
    resizeWorld(width, height) {
        // Resize the simulation canvas and environment
        if (this.simulation && this.simulation.canvas) {
            this.simulation.canvas.width = width;
            this.simulation.canvas.height = height;
            
            // Update environment dimensions
            if (this.simulation.environment) {
                this.simulation.environment.width = width;
                this.simulation.environment.height = height;
                
                // Regenerate climate map for new dimensions
                this.simulation.environment.regenerateClimateMap();
            }
            
            // Update graphics dimensions
            if (this.simulation.graphics) {
                this.simulation.graphics.width = width;
                this.simulation.graphics.height = height;
            }
            
            console.log(`🌍 World resized to ${width}x${height}`);
        }
    }
    
    handleBiomeFoodChange(param, value) {
        // Update display value
        const displayElement = document.getElementById(param + 'Value');
        if (displayElement) {
            displayElement.textContent = value.toFixed(1) + 'x';
        }
        
        // Apply biome food density to environment
        if (this.simulation && this.simulation.environment) {
            const biomeType = param.replace('Food', '');
            this.simulation.environment.setBiomeFoodDensity(biomeType, value);
        }
    }
    
    togglePanelMinimize() {
        const panel = this.elements.floatingPanel;
        const btn = this.elements.minimizeBtn;
        
        if (panel && btn) {
            panel.classList.toggle('minimized');
            btn.textContent = panel.classList.contains('minimized') ? '+' : '−';
        }
    }
    
    initializeDraggablePanel() {
        const panel = this.elements.floatingPanel;
        const header = this.elements.panelHeader;
        
        if (!panel || !header) return;
        
        let isDragging = false;
        let startX, startY, startLeft, startTop;
        
        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            
            const rect = panel.getBoundingClientRect();
            startLeft = rect.left;
            startTop = rect.top;
            
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
            
            e.preventDefault();
        });
        
        const onMouseMove = (e) => {
            if (!isDragging) return;
            
            const deltaX = e.clientX - startX;
            const deltaY = e.clientY - startY;
            
            const newLeft = Math.max(0, Math.min(window.innerWidth - panel.offsetWidth, startLeft + deltaX));
            const newTop = Math.max(0, Math.min(window.innerHeight - panel.offsetHeight, startTop + deltaY));
            
            panel.style.left = newLeft + 'px';
            panel.style.top = newTop + 'px';
            panel.style.right = 'auto';
        };
        
        const onMouseUp = () => {
            isDragging = false;
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };
    }
    
    saveAllSettings() {
        try {
            const settings = {
                // Display settings
                displayScale: this.elements.displayScale?.value || 0,
                worldWidth: this.elements.worldWidth?.value || 800,
                worldHeight: this.elements.worldHeight?.value || 600,
                aspectRatioLocked: this.aspectRatioLocked,
                
                // Biome food densities
                biomeFoodDensities: {
                    desert: this.elements.desertFood?.value || 0.3,
                    arid: this.elements.aridFood?.value || 0.6,
                    temperate: this.elements.temperateFood?.value || 1.0,
                    tropical: this.elements.tropicalFood?.value || 1.4,
                    rainforest: this.elements.rainforestFood?.value || 1.8
                },
                
                // Noise parameters
                noiseParameters: {
                    noiseScale: this.elements.noiseScale?.value || 4.0,
                    noiseAmplitude: this.elements.noiseAmplitude?.value || 1.0,
                    biomeDistortion: this.elements.biomeDistortion?.value || 2.0,
                    gridSize: this.elements.gridSize?.value || 20
                },
                
                // Environmental parameters
                environmentalParameters: {
                    climateVariation: this.elements.climateVariation?.value || 0.5,
                    temperature: this.elements.temperature?.value || 0.0,
                    seasonality: this.elements.seasonality?.value || 0.3,
                    weatherIntensity: this.elements.weatherIntensity?.value || 0.2,
                    predatorPressure: this.elements.predatorPressure?.value || 1.0,
                    diseaseRate: this.elements.diseaseRate?.value || 0.02,
                    migrationRate: this.elements.migrationRate?.value || 0.05,
                    resourceCompetition: this.elements.resourceCompetition?.value || 1.0
                },
                
                // Organism parameters
                organismParameters: {
                    initialPopulation: this.elements.initialPopulation?.value || 50,
                    carryingCapacity: this.elements.carryingCapacity?.value || 200,
                    moveSpeed: this.elements.moveSpeed?.value || 2.0,
                    energyEfficiency: this.elements.energyEfficiency?.value || 1.0,
                    reproductionRate: this.elements.reproductionRate?.value || 0.05,
                    lifespan: this.elements.lifespan?.value || 500,
                    foodAbundance: this.elements.foodAbundance?.value || 1.0,
                    mutationRate: this.elements.mutationRate?.value || 0.02
                },
                
                // Panel position
                panelPosition: {
                    left: this.elements.floatingPanel?.style.left || 'auto',
                    top: this.elements.floatingPanel?.style.top || '20px',
                    right: this.elements.floatingPanel?.style.right || '20px'
                },
                
                timestamp: Date.now()
            };
            
            localStorage.setItem('cellularLifeSimulatorSettings', JSON.stringify(settings));
            this.showNotification('💾 Settings saved successfully!', 'success');
            console.log('💾 Settings saved:', settings);
            
        } catch (error) {
            console.error('Error saving settings:', error);
            this.showNotification('❌ Failed to save settings', 'error');
        }
    }
    
    loadAllSettings() {
        try {
            const savedSettings = localStorage.getItem('cellularLifeSimulatorSettings');
            if (!savedSettings) return false;
            
            const settings = JSON.parse(savedSettings);
            console.log('📁 Loading settings:', settings);
            
            // Load display settings
            if (settings.displayScale !== undefined && this.elements.displayScale) {
                this.elements.displayScale.value = settings.displayScale;
                this.handleDisplayScaleChange(parseFloat(settings.displayScale));
            }
            
            // Load world size settings
            if (settings.worldWidth && this.elements.worldWidth) {
                this.elements.worldWidth.value = settings.worldWidth;
                document.getElementById('worldWidthValue').textContent = settings.worldWidth + 'px';
            }
            
            if (settings.worldHeight && this.elements.worldHeight) {
                this.elements.worldHeight.value = settings.worldHeight;
                document.getElementById('worldHeightValue').textContent = settings.worldHeight + 'px';
            }
            
            // Load aspect ratio lock state
            if (settings.aspectRatioLocked !== undefined) {
                this.aspectRatioLocked = settings.aspectRatioLocked;
                const button = this.elements.lockAspectRatio;
                if (button) {
                    if (this.aspectRatioLocked) {
                        button.textContent = '🔒 Lock Aspect Ratio';
                        button.classList.add('active');
                    } else {
                        button.textContent = '🔓 Unlock Aspect Ratio';
                        button.classList.remove('active');
                    }
                }
            }
            
            // Apply world size if both dimensions are loaded
            if (settings.worldWidth && settings.worldHeight) {
                this.resizeWorld(parseInt(settings.worldWidth), parseInt(settings.worldHeight));
            }
            
            // Load biome food densities
            if (settings.biomeFoodDensities) {
                Object.entries(settings.biomeFoodDensities).forEach(([biome, density]) => {
                    const element = this.elements[biome + 'Food'];
                    if (element) {
                        element.value = density;
                        this.handleBiomeFoodChange(biome + 'Food', parseFloat(density));
                    }
                });
            }
            
            // Load noise parameters
            if (settings.noiseParameters) {
                Object.entries(settings.noiseParameters).forEach(([param, value]) => {
                    const element = this.elements[param];
                    if (element) {
                        element.value = value;
                        this.handleNoiseParameterChange(param, parseFloat(value));
                    }
                });
            }
            
            // Load environmental parameters
            if (settings.environmentalParameters) {
                Object.entries(settings.environmentalParameters).forEach(([param, value]) => {
                    const element = this.elements[param];
                    if (element) {
                        element.value = value;
                        this.handleEnvironmentalParameterChange(param, parseFloat(value));
                    }
                });
            }
            
            // Load organism parameters
            if (settings.organismParameters) {
                Object.entries(settings.organismParameters).forEach(([param, value]) => {
                    const element = this.elements[param];
                    if (element) {
                        element.value = value;
                        this.handleParameterChange(param, parseFloat(value));
                    }
                });
            }
            
            // Load panel position
            if (settings.panelPosition && this.elements.floatingPanel) {
                const panel = this.elements.floatingPanel;
                if (settings.panelPosition.left !== 'auto') {
                    panel.style.left = settings.panelPosition.left;
                    panel.style.right = 'auto';
                } else {
                    panel.style.right = settings.panelPosition.right;
                }
                panel.style.top = settings.panelPosition.top;
            }
            
            this.showNotification('📁 Settings loaded successfully!', 'success');
            return true;
            
        } catch (error) {
            console.error('Error loading settings:', error);
            this.showNotification('❌ Failed to load settings', 'error');
            return false;
        }
    }
    
    updateDisplay() {
        try {
            if (!this.isInitialized || !this.simulation) return;
            
            const stats = this.simulation.getStatistics();
            if (!stats) return;
            
            // Update statistics
            if (this.elements.populationCount) {
                this.elements.populationCount.textContent = stats.population || 0;
                this.updateStatHighlight('populationCount', stats.population || 0);
            }
            
            if (this.elements.generationCount) {
                this.elements.generationCount.textContent = stats.currentGeneration || 0;
            }
            
            if (this.elements.averageAge) {
                this.elements.averageAge.textContent = stats.averageAge || 0;
            }
            
            if (this.elements.foodCount) {
                this.elements.foodCount.textContent = stats.foodCount || 0;
            }
            
            // Update population graph
            if (this.elements.graphCanvas && this.simulation.graphics) {
                const populationHistory = this.simulation.getPopulationHistory();
                if (populationHistory && populationHistory.length > 0) {
                    this.simulation.graphics.drawPopulationGraph(populationHistory, this.elements.graphCanvas);
                }
            }
        } catch (error) {
            console.error('Error updating UI display:', error);
        }
    }
    
    updateStatHighlight(elementId, value) {
        const element = this.elements[elementId]?.parentElement;
        if (!element) return;
        
        // Remove existing classes
        element.classList.remove('highlight', 'warning', 'danger');
        
        // Add appropriate class based on value
        if (elementId === 'populationCount') {
            if (value === 0) {
                element.classList.add('danger');
            } else if (value < 10) {
                element.classList.add('warning');
            } else if (value > 100) {
                element.classList.add('highlight');
            }
        }
    }
    
    loadPreset(presetName) {
        this.simulation.loadPreset(presetName);
        this.updateAllSliders();
        
        // Show notification
        this.showNotification(`Loaded ${presetName} preset`, 'success');
    }
    
    updateAllSliders() {
        try {
            const parameters = [
                'initialPopulation', 'carryingCapacity', 'moveSpeed', 'energyEfficiency',
                'reproductionRate', 'lifespan', 'foodAbundance', 'mutationRate'
            ];
            
            parameters.forEach(param => {
                try {
                    const slider = this.elements[param];
                    const value = this.simulation ? this.simulation.getParameter(param) : null;
                    
                    if (slider && value !== undefined && value !== null) {
                        slider.value = value;
                        this.updateValueDisplay(param, value);
                    }
                } catch (paramError) {
                    console.warn(`Error updating slider ${param}:`, paramError);
                }
            });
        } catch (error) {
            console.error('Error updating all sliders:', error);
        }
    }
    
    toggleFullscreen() {
        const simulationArea = document.getElementById('simulationArea');
        const fullscreenBtn = this.elements.fullscreenBtn;
        
        if (!simulationArea || !fullscreenBtn) {
            console.warn('Fullscreen elements not found');
            return;
        }
        
        if (!simulationArea.classList.contains('fullscreen')) {
            // Enter fullscreen
            simulationArea.classList.add('fullscreen');
            fullscreenBtn.textContent = '🔍 Exit Fullscreen';
            
            // Resize canvas to fullscreen
            const canvas = document.getElementById('simulationCanvas');
            if (canvas) {
                const newWidth = window.innerWidth - 40;
                const newHeight = window.innerHeight - 100;
                
                canvas.width = newWidth;
                canvas.height = newHeight;
                
                // Update simulation dimensions
                if (this.simulation) {
                    this.simulation.width = newWidth;
                    this.simulation.height = newHeight;
                    
                    // Update graphics dimensions
                    if (this.simulation.graphics) {
                        this.simulation.graphics.width = newWidth;
                        this.simulation.graphics.height = newHeight;
                    }
                    
                    // Update environment dimensions
                    if (this.simulation.environment) {
                        this.simulation.environment.width = newWidth;
                        this.simulation.environment.height = newHeight;
                    }
                }
            }
            
            // Hide other UI elements
            document.querySelector('.control-panel')?.style.setProperty('display', 'none');
            document.querySelector('.info-panel')?.style.setProperty('display', 'none');
            
        } else {
            // Exit fullscreen
            simulationArea.classList.remove('fullscreen');
            fullscreenBtn.textContent = '🔍 Fullscreen';
            
            // Restore canvas size
            const canvas = document.getElementById('simulationCanvas');
            if (canvas) {
                canvas.width = 800;
                canvas.height = 600;
                
                // Update simulation dimensions
                if (this.simulation) {
                    this.simulation.width = 800;
                    this.simulation.height = 600;
                    
                    // Update graphics dimensions
                    if (this.simulation.graphics) {
                        this.simulation.graphics.width = 800;
                        this.simulation.graphics.height = 600;
                    }
                    
                    // Update environment dimensions
                    if (this.simulation.environment) {
                        this.simulation.environment.width = 800;
                        this.simulation.environment.height = 600;
                    }
                }
            }
            
            // Show other UI elements
            document.querySelector('.control-panel')?.style.removeProperty('display');
            document.querySelector('.info-panel')?.style.removeProperty('display');
        }
        
        // Handle escape key to exit fullscreen
        const handleEscape = (e) => {
            if (e.key === 'Escape' && simulationArea.classList.contains('fullscreen')) {
                this.toggleFullscreen();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        
        if (simulationArea.classList.contains('fullscreen')) {
            document.addEventListener('keydown', handleEscape);
        }
    }
    
    saveSimulationState() {
        try {
            const data = this.simulation.exportData();
            const jsonString = JSON.stringify(data, null, 2);
            
            // Create download link
            const blob = new Blob([jsonString], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `cellular-life-simulation-${new Date().toISOString().slice(0, 19)}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.showNotification('Simulation state saved', 'success');
        } catch (error) {
            this.showNotification('Failed to save simulation state', 'error');
            console.error('Save error:', error);
        }
    }
    
    loadSimulationState() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    this.simulation.importData(data);
                    this.updateAllSliders();
                    this.showNotification('Simulation state loaded', 'success');
                } catch (error) {
                    this.showNotification('Failed to load simulation state', 'error');
                    console.error('Load error:', error);
                }
            };
            reader.readAsText(file);
        };
        
        input.click();
    }
    
    exportSimulationData() {
        try {
            const data = this.simulation.exportData();
            
            // Create CSV data for easy analysis
            const csvData = this.convertToCSV(data);
            const blob = new Blob([csvData], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `cellular-life-data-${new Date().toISOString().slice(0, 19)}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.showNotification('Data exported to CSV', 'success');
        } catch (error) {
            this.showNotification('Failed to export data', 'error');
            console.error('Export error:', error);
        }
    }
    
    convertToCSV(data) {
        const headers = ['Timestamp', 'Population', 'Generation', 'Average_Age', 'Food_Count'];
        const rows = [headers.join(',')];
        
        if (data.populationHistory) {
            data.populationHistory.forEach((pop, index) => {
                const row = [
                    new Date().toISOString(),
                    pop,
                    data.statistics?.currentGeneration || 0,
                    data.statistics?.averageAge || 0,
                    data.statistics?.foodCount || 0
                ];
                rows.push(row.join(','));
            });
        }
        
        return rows.join('\n');
    }
    
    handleKeyboardShortcuts(e) {
        // Prevent shortcuts when typing in input fields
        if (e.target.tagName === 'INPUT') return;
        
        switch (e.key.toLowerCase()) {
            case ' ':
                e.preventDefault();
                this.elements.playPauseBtn?.click();
                break;
            case 'r':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.elements.resetBtn?.click();
                }
                break;
            case 's':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.saveSimulationState();
                }
                break;
            case 'o':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.loadSimulationState();
                }
                break;
            case 'arrowup':
                e.preventDefault();
                this.adjustSpeed(1);
                break;
            case 'arrowdown':
                e.preventDefault();
                this.adjustSpeed(-1);
                break;
        }
    }
    
    adjustSpeed(delta) {
        const currentSpeed = parseFloat(this.elements.speedSlider.value);
        const newSpeed = Math.max(1, Math.min(10, currentSpeed + delta));
        this.elements.speedSlider.value = newSpeed;
        this.simulation.setSpeed(newSpeed);
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 6px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            transition: all 0.3s ease;
            transform: translateX(100%);
        `;
        
        // Set background color based on type
        switch (type) {
            case 'success':
                notification.style.backgroundColor = '#2ecc71';
                break;
            case 'error':
                notification.style.backgroundColor = '#e74c3c';
                break;
            case 'warning':
                notification.style.backgroundColor = '#f39c12';
                break;
            default:
                notification.style.backgroundColor = '#3498db';
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    startUpdateLoop() {
        const update = () => {
            this.updateDisplay();
            requestAnimationFrame(update);
        };
        update();
    }
    
    // Utility methods for advanced features
    toggleCollapsibleSections() {
        const sections = document.querySelectorAll('.panel-section');
        sections.forEach(section => {
            const header = section.querySelector('h3');
            if (header) {
                header.addEventListener('click', () => {
                    section.classList.toggle('collapsed');
                });
            }
        });
    }
    
    addTooltips() {
        const tooltips = {
            'moveSpeed': 'How fast organisms move around the world',
            'energyEfficiency': 'How efficiently organisms use energy',
            'reproductionRate': 'Probability of reproduction when conditions are met',
            'mutationRate': 'Chance of genetic mutations in offspring',
            'foodAbundance': 'Rate at which food spawns in the environment',
            'carryingCapacity': 'Maximum sustainable population size'
        };
        
        Object.entries(tooltips).forEach(([id, tooltip]) => {
            const element = document.getElementById(id);
            if (element) {
                element.parentElement.setAttribute('data-tooltip', tooltip);
                element.parentElement.classList.add('tooltip');
            }
        });
    }
    
    initialize() {
        this.toggleCollapsibleSections();
        this.addTooltips();
        this.updateAllSliders();
    }
}

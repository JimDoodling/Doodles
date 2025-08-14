// Main Application - Initializes and coordinates all components

class CellularLifeApp {
    constructor() {
        this.simulation = null;
        this.ui = null;
        this.presets = null;
        this.isInitialized = false;
        
        // Application state
        this.currentPreset = 'default';
        this.lastSaveTime = null;
        this.autoSaveInterval = null;
        
        // Performance monitoring
        this.performanceStats = {
            frameCount: 0,
            lastFPSCheck: Date.now(),
            averageFPS: 60
        };
        
        // Initialize when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initialize());
        } else {
            this.initialize();
        }
    }
    
    async initialize() {
        try {
            console.log('🧬 Initializing Cellular Life Simulator...');
            
            // Initialize core components
            this.initializeSimulation();
            this.initializePresets();
            this.initializeUI();
            
            // Setup application features
            this.setupAutoSave();
            this.setupPerformanceMonitoring();
            this.setupErrorHandling();
            
            // Load initial state
            this.loadInitialState();
            
            // Start the simulation
            this.startSimulation();
            
            this.isInitialized = true;
            console.log('✅ Cellular Life Simulator initialized successfully!');
            
            // Show welcome message
            this.showWelcomeMessage();
            
        } catch (error) {
            console.error('❌ Failed to initialize Cellular Life Simulator:', error);
            this.showErrorMessage('Failed to initialize the simulator. Please refresh the page.');
        }
    }
    
    initializeSimulation() {
        const canvas = document.getElementById('simulationCanvas');
        if (!canvas) {
            throw new Error('Simulation canvas not found');
        }
        
        this.simulation = new Simulation('simulationCanvas', 800, 600);
        console.log('🎮 Simulation engine initialized');
    }
    
    initializePresets() {
        this.presets = new Presets();
        console.log('📋 Presets system initialized');
    }
    
    initializeUI() {
        this.ui = new UI(this.simulation);
        this.ui.initialize();
        
        // Connect presets to UI
        this.connectPresetsToUI();
        
        console.log('🎨 User interface initialized');
    }
    
    connectPresetsToUI() {
        // Override the UI's loadPreset method to use our presets system
        const originalLoadPreset = this.ui.loadPreset.bind(this.ui);
        this.ui.loadPreset = (presetName) => {
            const preset = this.presets.getPreset(presetName);
            if (preset) {
                // Track usage
                this.presets.trackPresetUsage(presetName);
                
                // Apply preset to simulation
                Object.entries(preset.parameters).forEach(([param, value]) => {
                    this.simulation.setParameter(param, value);
                });
                
                // Update UI
                this.ui.updateAllSliders();
                this.currentPreset = presetName;
                
                // Reset and restart simulation with new parameters
                this.simulation.reset();
                this.simulation.spawnInitialPopulation();
                
                console.log(`📋 Loaded preset: ${preset.name}`);
                this.ui.showNotification(`Loaded ${preset.name} preset`, 'success');
            }
        };
    }
    
    setupAutoSave() {
        // Auto-save simulation state every 5 minutes
        this.autoSaveInterval = setInterval(() => {
            this.autoSave();
        }, 5 * 60 * 1000);
        
        // Save on page unload
        window.addEventListener('beforeunload', () => {
            this.autoSave();
        });
    }
    
    autoSave() {
        try {
            const data = this.simulation.exportData();
            localStorage.setItem('cellularLifeAutoSave', JSON.stringify({
                data: data,
                timestamp: Date.now(),
                preset: this.currentPreset
            }));
            this.lastSaveTime = Date.now();
            console.log('💾 Auto-saved simulation state');
        } catch (error) {
            console.warn('Failed to auto-save:', error);
        }
    }
    
    loadAutoSave() {
        try {
            const saved = localStorage.getItem('cellularLifeAutoSave');
            if (saved) {
                const saveData = JSON.parse(saved);
                const age = Date.now() - saveData.timestamp;
                
                // Only load if save is less than 24 hours old
                if (age < 24 * 60 * 60 * 1000) {
                    this.simulation.importData(saveData.data);
                    this.currentPreset = saveData.preset || 'default';
                    this.ui.updateAllSliders();
                    console.log('📂 Loaded auto-saved state');
                    return true;
                }
            }
        } catch (error) {
            console.warn('Failed to load auto-save:', error);
        }
        return false;
    }
    
    setupPerformanceMonitoring() {
        setInterval(() => {
            this.updatePerformanceStats();
        }, 1000);
    }
    
    updatePerformanceStats() {
        const now = Date.now();
        const deltaTime = now - this.performanceStats.lastFPSCheck;
        
        if (deltaTime >= 1000) {
            this.performanceStats.averageFPS = 
                (this.performanceStats.frameCount * 1000) / deltaTime;
            this.performanceStats.frameCount = 0;
            this.performanceStats.lastFPSCheck = now;
            
            // Adjust simulation quality based on performance
            this.adjustPerformance();
        }
        
        this.performanceStats.frameCount++;
    }
    
    adjustPerformance() {
        const fps = this.performanceStats.averageFPS;
        
        // If FPS is too low, reduce visual effects
        if (fps < 30) {
            this.simulation.graphics.showGrid = false;
            this.simulation.graphics.maxTrailLength = 5;
            console.log('⚡ Reduced visual effects for better performance');
        } else if (fps > 50) {
            this.simulation.graphics.maxTrailLength = 20;
        }
    }
    
    setupErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Application error:', event.error);
            this.showErrorMessage('An unexpected error occurred. The simulation may not work correctly.');
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
        });
    }
    
    loadInitialState() {
        // Try to load auto-saved state first
        if (!this.loadAutoSave()) {
            // Otherwise load default preset
            this.ui.loadPreset('default');
        }
    }
    
    startSimulation() {
        // Start with initial population
        this.simulation.spawnInitialPopulation();
        
        // Don't auto-start the simulation - let user control it
        console.log('🎯 Simulation ready to start');
    }
    
    showWelcomeMessage() {
        const welcomeMessage = `
            <div style="text-align: center; padding: 20px;">
                <h3>🧬 Welcome to Cellular Life Simulator!</h3>
                <p>Watch organisms evolve, reproduce, and adapt in real-time.</p>
                <div style="margin: 15px 0;">
                    <strong>Quick Start:</strong><br>
                    1. Click "▶️ Start" to begin the simulation<br>
                    2. Adjust parameters in real-time using the controls<br>
                    3. Try different presets to see various scenarios<br>
                    4. Use Shift+Click to add organisms, Ctrl+Click to add food
                </div>
                <div style="margin: 15px 0; font-size: 12px; color: #666;">
                    <strong>Keyboard Shortcuts:</strong><br>
                    Space: Play/Pause | Ctrl+R: Reset | Ctrl+S: Save | ↑↓: Speed
                </div>
            </div>
        `;
        
        // Create welcome modal
        this.showModal('Welcome', welcomeMessage);
    }
    
    showModal(title, content) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            border-radius: 10px;
            max-width: 500px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        `;
        
        modalContent.innerHTML = `
            <div style="padding: 20px; border-bottom: 1px solid #eee;">
                <h2 style="margin: 0; color: #333;">${title}</h2>
            </div>
            <div style="padding: 20px;">
                ${content}
            </div>
            <div style="padding: 20px; border-top: 1px solid #eee; text-align: right;">
                <button id="modalCloseBtn" style="
                    padding: 10px 20px;
                    background: #007bff;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                ">Got it!</button>
            </div>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        // Close modal handlers
        const closeModal = () => {
            try {
                if (modal && modal.parentNode === document.body) {
                    document.body.removeChild(modal);
                }
            } catch (error) {
                // Modal already removed, ignore error
                console.warn('Modal already removed:', error.message);
            }
        };
        
        document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Auto-close after 10 seconds
        setTimeout(closeModal, 10000);
    }
    
    showErrorMessage(message) {
        this.showModal('Error', `
            <div style="text-align: center; color: #e74c3c;">
                <h3>⚠️ Error</h3>
                <p>${message}</p>
                <p style="font-size: 14px; margin-top: 20px;">
                    Try refreshing the page or check the browser console for more details.
                </p>
            </div>
        `);
    }
    
    // Public API methods for external control
    getSimulation() {
        return this.simulation;
    }
    
    getUI() {
        return this.ui;
    }
    
    getPresets() {
        return this.presets;
    }
    
    getCurrentPreset() {
        return this.currentPreset;
    }
    
    getPerformanceStats() {
        return { ...this.performanceStats };
    }
    
    // Cleanup method
    destroy() {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
        }
        
        if (this.simulation) {
            this.simulation.stop();
        }
        
        console.log('🧹 Cellular Life Simulator cleaned up');
    }
}

// Global application instance
let cellularLifeApp;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    cellularLifeApp = new CellularLifeApp();
});

// Make app available globally for debugging
window.CellularLife = {
    app: () => cellularLifeApp,
    simulation: () => cellularLifeApp?.getSimulation(),
    ui: () => cellularLifeApp?.getUI(),
    presets: () => cellularLifeApp?.getPresets(),
    
    // Debug helpers
    debug: {
        addOrganisms: (count = 10) => {
            const sim = cellularLifeApp?.getSimulation();
            if (sim) {
                sim.spawnOrganisms(count);
                console.log(`Added ${count} organisms`);
            }
        },
        
        addFood: (count = 20) => {
            const sim = cellularLifeApp?.getSimulation();
            if (sim) {
                for (let i = 0; i < count; i++) {
                    sim.environment.food.push({
                        x: Math.random() * sim.width,
                        y: Math.random() * sim.height,
                        size: 3,
                        energy: 20,
                        type: 'normal',
                        age: 0,
                        maxAge: 1000
                    });
                }
                console.log(`Added ${count} food items`);
            }
        },
        
        getStats: () => {
            const sim = cellularLifeApp?.getSimulation();
            return sim ? sim.getStatistics() : null;
        },
        
        exportData: () => {
            const sim = cellularLifeApp?.getSimulation();
            if (sim) {
                const data = sim.exportData();
                console.log('Simulation data:', data);
                return data;
            }
        }
    }
};

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CellularLifeApp;
}

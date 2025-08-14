// Graphics Class - Handles all visual rendering for the simulation

class Graphics {
    constructor(ctx, width, height) {
        this.ctx = ctx;
        this.width = width;
        this.height = height;
        
        // Visual settings
        this.backgroundColor = '#f8f9fa';
        this.gridColor = '#e9ecef';
        this.showGrid = true;
        this.displayScale = 1.0;
        
        // Trail system for organism movement
        this.trails = new Map();
        this.maxTrailLength = 20;
        
        // Color palettes
        this.colorPalettes = {
            species: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8'],
            energy: {
                high: '#2ecc71',
                medium: '#f39c12',
                low: '#e74c3c',
                critical: '#8b0000'
            },
            age: {
                young: '#3498db',
                adult: '#9b59b6',
                old: '#34495e'
            },
            generation: ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#3498db', '#9b59b6', '#1abc9c']
        };
    }
    
    setDisplayScale(scale) {
        this.displayScale = scale;
        // Reset any previous transformations
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        // Apply new scaling
        this.ctx.scale(scale, scale);
    }
    
    clear() {
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        if (this.showGrid) {
            this.drawGrid();
        }
    }
    
    drawGrid() {
        this.ctx.strokeStyle = this.gridColor;
        this.ctx.lineWidth = 0.5;
        this.ctx.globalAlpha = 0.3;
        
        const gridSize = 50;
        
        // Vertical lines
        for (let x = 0; x <= this.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }
        
        // Horizontal lines
        for (let y = 0; y <= this.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
        
        this.ctx.globalAlpha = 1;
    }
    
    drawOrganisms(organisms, options = {}) {
        const { colorMode = 'species', showEnergy = false, showTrails = false } = options;
        
        organisms.forEach((organism, index) => {
            // Update trails
            if (showTrails) {
                this.updateTrail(organism);
                this.drawTrail(organism);
            }
            
            // Draw organism
            this.drawOrganism(organism, colorMode, index);
            
            // Draw energy bar
            if (showEnergy) {
                this.drawEnergyBar(organism);
            }
            
            // Draw state indicator
            this.drawStateIndicator(organism);
        });
    }
    
    drawOrganism(organism, colorMode, index) {
        const ctx = this.ctx;
        const traits = organism.traits;
        const x = organism.x;
        const y = organism.y;
        // Use current body size from growth system
        const size = organism.currentBodySize || traits.maxBodySize || traits.bodySize || 5;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(organism.direction);
        
        // Apply opacity based on organism state
        ctx.globalAlpha = organism.opacity * Math.max(0.3, organism.energy / 150);
        
        // Draw tail first (behind body)
        if (traits.hasTail) {
            this.drawTail(ctx, traits);
        }
        
        // Draw main body with evolved shape - pass organism for growth data
        this.drawEvolutionaryBody(ctx, traits, colorMode, index, organism);
        
        // Draw spikes
        if (traits.hasSpikes) {
            this.drawSpikes(ctx, traits);
        }
        
        // Draw eyes
        if (traits.hasEyes) {
            this.drawEyes(ctx, traits);
        }
        
        // Draw sensory indicators
        this.drawSensoryIndicators(ctx, organism);
        
        // Draw direction indicator for active organisms
        if (organism.state === 'seeking_food' || organism.state === 'seeking_mate') {
            this.drawDirectionIndicator(ctx, traits);
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(organism.direction) * (size + 3), Math.sin(organism.direction) * (size + 3));
            ctx.stroke();
        }
        
        // Draw age rings for older organisms (use current body size)
        if (organism.age > 200) {
            const rings = Math.floor(organism.age / 200);
            for (let i = 1; i <= Math.min(rings, 3); i++) {
                ctx.strokeStyle = this.lightenColor(traits.primaryColor, 0.5);
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.arc(0, 0, size + i * 2, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
        
        // Draw growth indicator for young organisms
        if (organism.growthProgress < 1.0) {
            const growthRing = size * (1 + (1 - organism.growthProgress) * 0.3);
            ctx.strokeStyle = this.lightenColor(traits.primaryColor, 0.7);
            ctx.lineWidth = 1;
            ctx.setLineDash([2, 2]);
            ctx.beginPath();
            ctx.arc(0, 0, growthRing, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }
        
        ctx.restore();
    }
    
    drawEvolutionaryBody(ctx, traits, colorMode, index, organism) {
        // Use current body size from growth system, fallback to maxBodySize or old bodySize
        const baseSize = organism ? organism.currentBodySize : (traits.maxBodySize || traits.bodySize || 5);
        const primaryColor = traits.primaryColor;
        const segments = traits.bodySegments || 1;
        const armorThickness = traits.armorThickness || 0;
        
        ctx.fillStyle = primaryColor;
        
        // Draw segmented body
        this.drawSegmentedBody(ctx, traits, baseSize, segments);
        
        // Draw armor if present
        if (armorThickness > 0.1) {
            this.drawArmor(ctx, traits, baseSize, segments, armorThickness);
        }
    }
    
    drawSegmentedBody(ctx, traits, baseSize, segments) {
        const primaryColor = traits.primaryColor;
        // Normal segment spacing without extreme elongation
        const segmentSpacing = baseSize * 0.3; // Standard segment spacing
        
        for (let i = 0; i < segments; i++) {
            const segmentSize = baseSize * (1 - i * 0.15); // Each segment slightly smaller
            const offsetY = i * segmentSpacing;
            
            // Standard segment rendering without elongation
            const lengthStretch = 1; // No elongation stretching
            
            ctx.save();
            ctx.translate(0, offsetY);
            ctx.fillStyle = primaryColor;
            
            // Draw individual segment based on body shape (stretched for elongated organisms)
            ctx.beginPath();
            switch (traits.bodyShape) {
                case 'circle':
                    ctx.arc(0, 0, segmentSize, 0, Math.PI * 2);
                    break;
                case 'oval':
                    ctx.ellipse(0, 0, segmentSize * 1.2, segmentSize * 0.8, 0, 0, Math.PI * 2);
                    break;
                case 'triangle':
                    ctx.moveTo(0, -segmentSize);
                    ctx.lineTo(-segmentSize * 0.8, segmentSize * 0.6);
                    ctx.lineTo(segmentSize * 0.8, segmentSize * 0.6);
                    break;
                case 'square':
                    ctx.rect(-segmentSize * 0.8, -segmentSize * 0.8, 
                            segmentSize * 1.6, segmentSize * 1.6);
                    break;
                case 'diamond':
                    ctx.moveTo(0, -segmentSize);
                    ctx.lineTo(segmentSize, 0);
                    ctx.lineTo(0, segmentSize);
                    ctx.lineTo(-segmentSize, 0);
                    break;
                default:
                    ctx.arc(0, 0, segmentSize, 0, Math.PI * 2);
                    break;
            }
            
            ctx.fill();
            
            // Draw pattern overlay on each segment
            this.drawPattern(ctx, traits, segmentSize);
            
            // Draw segment outline
            ctx.strokeStyle = this.darkenColor(primaryColor, 0.3);
            ctx.lineWidth = 1;
            ctx.stroke();
            
            ctx.restore();
        }
    }
    
    drawArmor(ctx, traits, baseSize, segments, armorThickness) {
        // Armor color - contrasting with primary color
        const armorColor = this.getContrastingArmorColor(traits.primaryColor);
        const armorWidth = Math.max(2, armorThickness * 4); // Thickness of armor outline
        // Standard segment spacing without extreme elongation
        const segmentSpacing = baseSize * 0.3;
        const lengthStretch = 1; // No elongation stretching
        
        for (let i = 0; i < segments; i++) {
            const segmentSize = baseSize * (1 - i * 0.15);
            const offsetY = i * segmentSpacing;
            
            ctx.save();
            ctx.translate(0, offsetY);
            ctx.strokeStyle = armorColor;
            ctx.lineWidth = armorWidth;
            
            // Draw armor outline around each segment (stretched for elongated organisms)
            ctx.beginPath();
            switch (traits.bodyShape) {
                case 'circle':
                    ctx.arc(0, 0, segmentSize + armorWidth/2, 0, Math.PI * 2);
                    break;
                case 'oval':
                    ctx.ellipse(0, 0, segmentSize * 1.2 + armorWidth/2, segmentSize * 0.8 + armorWidth/2, 0, 0, Math.PI * 2);
                    break;
                case 'triangle':
                    const armorOffset = armorWidth/2;
                    ctx.moveTo(0, -segmentSize - armorOffset);
                    ctx.lineTo(-segmentSize * 0.8 - armorOffset, segmentSize * 0.6 + armorOffset);
                    ctx.lineTo(segmentSize * 0.8 + armorOffset, segmentSize * 0.6 + armorOffset);
                    ctx.closePath();
                    break;
                case 'square':
                    const squareOffset = armorWidth/2;
                    ctx.rect(-segmentSize * 0.8 - squareOffset, -segmentSize * 0.8 - squareOffset, 
                            segmentSize * 1.6 + squareOffset * 2, segmentSize * 1.6 + squareOffset * 2);
                    break;
                case 'diamond':
                    const diamondOffset = armorWidth/2;
                    ctx.moveTo(0, -segmentSize - diamondOffset);
                    ctx.lineTo(segmentSize + diamondOffset, 0);
                    ctx.lineTo(0, segmentSize + diamondOffset);
                    ctx.lineTo(-segmentSize - diamondOffset, 0);
                    ctx.closePath();
                    break;
                default:
                    ctx.arc(0, 0, segmentSize + armorWidth/2, 0, Math.PI * 2);
                    break;
            }
            
            ctx.stroke();
            
            // Add armor plates/ridges for heavy armor
            if (armorThickness > 0.6) {
                ctx.strokeStyle = this.darkenColor(armorColor, 0.2);
                ctx.lineWidth = 1;
                
                // Draw armor ridges
                for (let ridge = 0; ridge < 3; ridge++) {
                    const ridgeRadius = segmentSize * (0.7 + ridge * 0.1);
                    ctx.beginPath();
                    ctx.arc(0, 0, ridgeRadius, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }
            
            ctx.restore();
        }
    }
    
    getContrastingArmorColor(primaryColor) {
        // Convert primary color to contrasting armor color
        const colors = {
            '#ff6b6b': '#2c3e50', // Red -> Dark blue-gray
            '#4ecdc4': '#8b4513', // Teal -> Brown
            '#45b7d1': '#654321', // Blue -> Dark brown
            '#96ceb4': '#4a4a4a', // Green -> Dark gray
            '#ffeaa7': '#2f4f4f', // Yellow -> Dark slate gray
            '#dda0dd': '#2f2f2f', // Purple -> Very dark gray
            '#98d8c8': '#8b0000'  // Light teal -> Dark red
        };
        
        return colors[primaryColor] || '#2c3e50'; // Default to dark blue-gray
    }
    
    drawPattern(ctx, traits, size) {
        ctx.fillStyle = traits.secondaryColor;
        
        switch (traits.pattern) {
            case 'stripes':
                if (traits.hasStripes) {
                    for (let i = -size; i < size; i += size / 3) {
                        ctx.fillRect(i, -size, size / 6, size * 2);
                    }
                }
                break;
            case 'spots':
                for (let i = 0; i < 4; i++) {
                    const angle = (i * Math.PI) / 2;
                    const x = (size * 0.5) * Math.cos(angle);
                    const y = (size * 0.5) * Math.sin(angle);
                    ctx.beginPath();
                    ctx.arc(x, y, size * 0.2, 0, Math.PI * 2);
                    ctx.fill();
                }
                break;
            case 'rings':
                ctx.beginPath();
                ctx.arc(0, 0, size * 0.6, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2);
                ctx.stroke();
                break;
        }
    }
    
    drawEyes(ctx, traits) {
        const eyeSize = traits.eyeSize * 2;
        const eyeCount = Math.min(traits.eyeCount, 4);
        
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        
        for (let i = 0; i < eyeCount; i++) {
            let eyeX, eyeY;
            
            if (eyeCount === 1) {
                eyeX = 0;
                eyeY = -traits.bodySize * 0.3;
            } else if (eyeCount === 2) {
                eyeX = (i === 0 ? -1 : 1) * traits.bodySize * 0.3;
                eyeY = -traits.bodySize * 0.2;
            } else {
                const angle = (i * 2 * Math.PI) / eyeCount - Math.PI / 2;
                eyeX = traits.bodySize * 0.4 * Math.cos(angle);
                eyeY = traits.bodySize * 0.4 * Math.sin(angle);
            }
            
            // Draw eye white
            ctx.beginPath();
            ctx.arc(eyeX, eyeY, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Draw pupil
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(eyeX, eyeY, eyeSize * 0.5, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = '#ffffff';
        }
    }
    
    drawSpikes(ctx, traits) {
        const spikeLength = traits.spikeLength * traits.bodySize;
        const spikeCount = 6;
        
        ctx.strokeStyle = traits.primaryColor;
        ctx.lineWidth = 2;
        
        for (let i = 0; i < spikeCount; i++) {
            const angle = (i * 2 * Math.PI) / spikeCount;
            const startX = traits.bodySize * Math.cos(angle);
            const startY = traits.bodySize * Math.sin(angle);
            const endX = (traits.bodySize + spikeLength) * Math.cos(angle);
            const endY = (traits.bodySize + spikeLength) * Math.sin(angle);
            
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
        }
    }
    
    drawTail(ctx, traits) {
        const tailLength = traits.tailLength * traits.bodySize;
        
        ctx.strokeStyle = traits.primaryColor;
        ctx.lineWidth = traits.bodySize * 0.3;
        ctx.lineCap = 'round';
        
        // Draw curved tail behind the organism
        ctx.beginPath();
        ctx.moveTo(-traits.bodySize * 0.5, 0);
        ctx.quadraticCurveTo(
            -traits.bodySize - tailLength * 0.5,
            tailLength * 0.3,
            -traits.bodySize - tailLength,
            0
        );
        ctx.stroke();
    }
    
    drawSensoryIndicators(ctx, organism) {
        const traits = organism.traits;
        
        // Draw vision range for organisms with eyes
        if (traits.hasEyes && traits.sensoryType === 'vision') {
            ctx.strokeStyle = 'rgba(255, 255, 0, 0.1)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(0, 0, traits.visionRange, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        // Draw smell indicators for smell-based organisms
        if (traits.sensoryType === 'smell') {
            ctx.strokeStyle = 'rgba(0, 255, 0, 0.1)';
            ctx.lineWidth = 1;
            ctx.setLineDash([2, 2]);
            ctx.beginPath();
            ctx.arc(0, 0, traits.smellRange, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }
    
    drawDirectionIndicator(ctx, traits) {
        ctx.strokeStyle = traits.primaryColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(traits.bodySize * 1.5, 0);
        ctx.stroke();
    }
    
    getOrganismColor(organism, colorMode, index) {
        switch (colorMode) {
            case 'energy':
                if (organism.energy > 80) return this.colorPalettes.energy.high;
                if (organism.energy > 50) return this.colorPalettes.energy.medium;
                if (organism.energy > 20) return this.colorPalettes.energy.low;
                return this.colorPalettes.energy.critical;
                
            case 'age':
                if (organism.age < 100) return this.colorPalettes.age.young;
                if (organism.age < 300) return this.colorPalettes.age.adult;
                return this.colorPalettes.age.old;
                
            case 'generation':
                const genIndex = organism.generation % this.colorPalettes.generation.length;
                return this.colorPalettes.generation[genIndex];
                
            case 'speed':
                const speedNormalized = Math.min(1, organism.traits.speed / 5);
                return this.interpolateColor('#3498db', '#e74c3c', speedNormalized);
                
            case 'species':
            default:
                // Use evolved primary color for species mode
                return organism.traits.primaryColor || this.colorPalettes.species[index % this.colorPalettes.species.length];
        }
    }
    
    drawEnergyBar(organism) {
        const ctx = this.ctx;
        const barWidth = organism.traits.size * 2;
        const barHeight = 3;
        const x = organism.x - barWidth / 2;
        const y = organism.y - organism.traits.size - 8;
        
        // Background
        ctx.fillStyle = '#333';
        ctx.fillRect(x, y, barWidth, barHeight);
        
        // Energy level
        const energyPercent = organism.energy / organism.maxEnergy;
        const energyWidth = barWidth * energyPercent;
        
        if (energyPercent > 0.6) ctx.fillStyle = '#2ecc71';
        else if (energyPercent > 0.3) ctx.fillStyle = '#f39c12';
        else ctx.fillStyle = '#e74c3c';
        
        ctx.fillRect(x, y, energyWidth, barHeight);
    }
    
    drawStateIndicator(organism) {
        const ctx = this.ctx;
        const size = 4;
        const x = organism.x + organism.traits.size + 2;
        const y = organism.y - organism.traits.size - 2;
        
        let color;
        switch (organism.state) {
            case 'seeking_food':
                color = '#f39c12';
                break;
            case 'seeking_mate':
                color = '#e91e63';
                break;
            case 'reproducing':
                color = '#9c27b0';
                break;
            default:
                color = '#95a5a6';
        }
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    updateTrail(organism) {
        if (!this.trails.has(organism.id)) {
            this.trails.set(organism.id, []);
        }
        
        const trail = this.trails.get(organism.id);
        trail.push({ x: organism.x, y: organism.y });
        
        if (trail.length > this.maxTrailLength) {
            trail.shift();
        }
    }
    
    drawTrail(organism) {
        const trail = this.trails.get(organism.id);
        if (!trail || trail.length < 2) return;
        
        const ctx = this.ctx;
        ctx.strokeStyle = organism.traits.color || '#95a5a6';
        ctx.globalAlpha = 0.3;
        
        for (let i = 1; i < trail.length; i++) {
            const alpha = i / trail.length;
            ctx.globalAlpha = alpha * 0.3;
            ctx.lineWidth = alpha * 2;
            
            ctx.beginPath();
            ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
            ctx.lineTo(trail[i].x, trail[i].y);
            ctx.stroke();
        }
        
        ctx.globalAlpha = 1;
    }
    
    drawFood(food) {
        const ctx = this.ctx;
        
        food.forEach(item => {
            ctx.save();
            ctx.translate(item.x, item.y);
            
            // Pulsing effect for super food
            if (item.type === 'super') {
                const pulse = 1 + 0.2 * Math.sin(Date.now() * 0.01);
                ctx.scale(pulse, pulse);
            }
            
            // Food color based on type
            ctx.fillStyle = item.type === 'super' ? '#ff6b6b' : '#2ecc71';
            
            // Draw food as a circle
            ctx.beginPath();
            ctx.arc(0, 0, item.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Add sparkle effect for super food
            if (item.type === 'super') {
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(-item.size * 0.7, 0);
                ctx.lineTo(item.size * 0.7, 0);
                ctx.moveTo(0, -item.size * 0.7);
                ctx.lineTo(0, item.size * 0.7);
                ctx.stroke();
            }
            
            ctx.restore();
        });
    }
    
    drawObstacles(obstacles) {
        const ctx = this.ctx;
        ctx.fillStyle = '#34495e';
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 2;
        
        obstacles.forEach(obstacle => {
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        });
    }
    
    drawSimulationStats(stats, simInfo) {
        const ctx = this.ctx;
        const padding = 10;
        const lineHeight = 18;
        let y = padding + lineHeight;
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(padding, padding, 200, lineHeight * 6 + padding);
        
        ctx.fillStyle = '#fff';
        ctx.font = '12px monospace';
        
        ctx.fillText(`Population: ${stats.population}`, padding + 5, y);
        y += lineHeight;
        ctx.fillText(`Generation: ${stats.currentGeneration}`, padding + 5, y);
        y += lineHeight;
        ctx.fillText(`Avg Age: ${stats.averageAge}`, padding + 5, y);
        y += lineHeight;
        ctx.fillText(`Food: ${stats.foodCount}`, padding + 5, y);
        y += lineHeight;
        ctx.fillText(`FPS: ${simInfo.fps}`, padding + 5, y);
        y += lineHeight;
        ctx.fillText(`Speed: ${simInfo.speed}x`, padding + 5, y);
    }
    
    renderClimateBackground(environment) {
        if (!environment.climateMap) return;
        
        const ctx = this.ctx;
        const gridSize = 20;
        const cellWidth = this.width / gridSize;
        const cellHeight = this.height / gridSize;
        
        // Create smooth gradient background using biome colors
        for (let x = 0; x < gridSize; x++) {
            for (let y = 0; y < gridSize; y++) {
                const climate = environment.climateMap[x][y];
                const startX = x * cellWidth;
                const startY = y * cellHeight;
                
                // Use the realistic biome color from the climate data
                let color;
                if (climate.color) {
                    const { r, g, b } = climate.color;
                    // Add elevation-based shading for topographical effect
                    const elevationShade = climate.elevation ? Math.max(0.2, 1 + climate.elevation * 0.3) : 1;
                    const adjustedR = Math.min(255, Math.max(0, r * elevationShade));
                    const adjustedG = Math.min(255, Math.max(0, g * elevationShade));
                    const adjustedB = Math.min(255, Math.max(0, b * elevationShade));
                    color = `rgba(${adjustedR}, ${adjustedG}, ${adjustedB}, 0.4)`;
                } else {
                    // Fallback colors
                    switch (climate.type) {
                        case 'desert': color = 'rgba(244, 208, 63, 0.4)'; break;
                        case 'arid': color = 'rgba(248, 196, 113, 0.4)'; break;
                        case 'temperate': color = 'rgba(130, 224, 170, 0.4)'; break;
                        case 'tropical': color = 'rgba(72, 201, 176, 0.4)'; break;
                        case 'rainforest': color = 'rgba(35, 155, 86, 0.4)'; break;
                        default: color = 'rgba(200, 200, 200, 0.2)';
                    }
                }
                
                // Create gradient effect for smoother transitions
                const gradient = ctx.createRadialGradient(
                    startX + cellWidth/2, startY + cellHeight/2, 0,
                    startX + cellWidth/2, startY + cellHeight/2, Math.max(cellWidth, cellHeight) * 0.8
                );
                
                gradient.addColorStop(0, color);
                gradient.addColorStop(1, color.replace(/0\.\d+\)$/, '0.1)'));
                
                ctx.fillStyle = gradient;
                ctx.fillRect(startX, startY, cellWidth, cellHeight);
                
                // Add subtle elevation contour lines for topographical effect
                if (climate.elevation && Math.abs(climate.elevation) > 0.15) {
                    ctx.strokeStyle = climate.elevation > 0 ? 'rgba(139, 69, 19, 0.2)' : 'rgba(70, 130, 180, 0.2)';
                    ctx.lineWidth = 1;
                    ctx.setLineDash([2, 2]);
                    ctx.strokeRect(startX + 2, startY + 2, cellWidth - 4, cellHeight - 4);
                    ctx.setLineDash([]);
                }
            }
        }
    }
    
    drawPopulationGraph(populationHistory, graphCanvas) {
        // Null check to prevent crashes
        if (!graphCanvas) {
            console.warn('⚠️ Population graph canvas is null, skipping graph rendering');
            return;
        }
        
        const ctx = graphCanvas.getContext('2d');
        if (!ctx) {
            console.warn('⚠️ Cannot get 2D context for population graph canvas');
            return;
        }
        
        const width = graphCanvas.width;
        const height = graphCanvas.height;
        
        // Clear canvas with climate background
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, width, height);
        
        // Add subtle grid overlay
        ctx.strokeStyle = 'rgba(200, 200, 200, 0.1)';
        ctx.lineWidth = 1;
        const gridSize = 40;
        for (let x = 0; x < width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        for (let y = 0; y < height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        if (populationHistory.length < 2) return;
        
        // Find max population for scaling
        const maxPop = Math.max(...populationHistory);
        const minPop = Math.min(...populationHistory);
        const range = maxPop - minPop || 1;
        
        // Draw grid lines
        ctx.strokeStyle = '#e9ecef';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 5; i++) {
            const y = (height / 5) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        // Draw population line
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        const dataPoints = Math.min(populationHistory.length, width);
        const startIndex = Math.max(0, populationHistory.length - dataPoints);
        
        for (let i = 0; i < dataPoints; i++) {
            const dataIndex = startIndex + i;
            const x = (i / (dataPoints - 1)) * width;
            const normalizedValue = (populationHistory[dataIndex] - minPop) / range;
            const y = height - (normalizedValue * height);
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.stroke();
        
        // Draw labels
        ctx.fillStyle = '#666';
        ctx.font = '10px Arial';
        ctx.fillText(`Max: ${maxPop}`, 5, 15);
        ctx.fillText(`Min: ${minPop}`, 5, height - 5);
    }
    
    // Utility color functions
    darkenColor(color, factor) {
        // Simple darkening with proper error handling
        try {
            if (color && color.startsWith('#') && color.length >= 7) {
                const r = parseInt(color.substring(1, 3), 16);
                const g = parseInt(color.substring(3, 5), 16);
                const b = parseInt(color.substring(5, 7), 16);
                
                const newR = Math.floor(r * (1 - factor));
                const newG = Math.floor(g * (1 - factor));
                const newB = Math.floor(b * (1 - factor));
                
                return `rgb(${newR}, ${newG}, ${newB})`;
            }
        } catch (e) {
            console.warn('Error darkening color:', color, e);
        }
        return color || '#666666';
    }
    
    lightenColor(color, factor) {
        try {
            if (color && color.startsWith('#') && color.length >= 7) {
                const r = parseInt(color.substring(1, 3), 16);
                const g = parseInt(color.substring(3, 5), 16);
                const b = parseInt(color.substring(5, 7), 16);
                
                const newR = Math.floor(r + (255 - r) * factor);
                const newG = Math.floor(g + (255 - g) * factor);
                const newB = Math.floor(b + (255 - b) * factor);
                
                return `rgb(${newR}, ${newG}, ${newB})`;
            }
        } catch (e) {
            console.warn('Error lightening color:', color, e);
        }
        return color || '#cccccc';
    }
    
    interpolateColor(color1, color2, factor) {
        try {
            if (color1 && color2 && color1.startsWith('#') && color2.startsWith('#') && 
                color1.length >= 7 && color2.length >= 7) {
                const r1 = parseInt(color1.substring(1, 3), 16);
                const g1 = parseInt(color1.substring(3, 5), 16);
                const b1 = parseInt(color1.substring(5, 7), 16);
                
                const r2 = parseInt(color2.substring(1, 3), 16);
                const g2 = parseInt(color2.substring(3, 5), 16);
                const b2 = parseInt(color2.substring(5, 7), 16);
                
                const r = Math.floor(r1 + (r2 - r1) * factor);
                const g = Math.floor(g1 + (g2 - g1) * factor);
                const b = Math.floor(b1 + (b2 - b1) * factor);
                
                return `rgb(${r}, ${g}, ${b})`;
            }
        } catch (e) {
            console.warn('Error interpolating colors:', color1, color2, e);
        }
        return color1 || '#888888';
    }
    
    clearTrails() {
        this.trails.clear();
    }
    
    setBackgroundColor(color) {
        this.backgroundColor = color;
    }
    
    toggleGrid() {
        this.showGrid = !this.showGrid;
    }
    
    resizeCanvas(newWidth, newHeight) {
        // Update internal dimensions
        this.width = newWidth;
        this.height = newHeight;
        
        // Update canvas dimensions if canvas exists
        if (this.ctx && this.ctx.canvas) {
            this.ctx.canvas.width = newWidth;
            this.ctx.canvas.height = newHeight;
            
            // Reset display scale after resize
            this.setDisplayScale(this.displayScale);
            
            console.log(`🖼️ Canvas resized to ${newWidth}x${newHeight}`);
        }
    }
}

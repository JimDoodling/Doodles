// Organism Class - Represents individual cellular life forms

class Organism {
    constructor(x, y, traits = {}) {
        // Position
        this.x = x;
        this.y = y;
        this.prevX = x;
        this.prevY = y;
        
        // Basic properties
        this.id = Math.random().toString(36).substr(2, 9);
        this.age = 0;
        this.generation = traits.generation || 0;
        this.energy = 120;
        this.maxEnergy = 200;
        
        // Genetic traits (can be inherited and mutated)
        this.traits = {
            // Basic traits
            speed: traits.speed || this.randomTrait(1, 3),
            energyEfficiency: traits.energyEfficiency || this.randomTrait(0.8, 1.2),
            reproductionThreshold: traits.reproductionThreshold || this.randomTrait(60, 80),
            lifespan: traits.lifespan || this.randomTrait(400, 600),
            aggressiveness: traits.aggressiveness || this.randomTrait(0, 1),
            sociability: traits.sociability || this.randomTrait(0, 1),
            
            // Visual traits
            maxBodySize: traits.maxBodySize || this.randomTrait(2, 15), // Genetic maximum size (much wider range)
            bodyShape: traits.bodyShape || this.randomShape(),
            primaryColor: traits.primaryColor || this.randomColor(),
            secondaryColor: traits.secondaryColor || this.randomColor(),
            pattern: traits.pattern || this.randomPattern(),
            
            // Body parts (0-1 probability of having each part)
            hasEyes: traits.hasEyes !== undefined ? traits.hasEyes : Math.random() > 0.3,
            eyeSize: traits.eyeSize || this.randomTrait(0.5, 2.0),
            eyeCount: traits.eyeCount || Math.floor(this.randomTrait(1, 4)),
            hasSpikes: traits.hasSpikes !== undefined ? traits.hasSpikes : Math.random() > 0.7,
            spikeLength: traits.spikeLength || this.randomTrait(0.5, 2.0),
            hasTail: traits.hasTail !== undefined ? traits.hasTail : Math.random() > 0.5,
            tailLength: traits.tailLength || this.randomTrait(0.5, 3.0),
            hasStripes: traits.hasStripes !== undefined ? traits.hasStripes : Math.random() > 0.6,
            
            // Sensory capabilities
            visionRange: traits.visionRange || this.randomTrait(20, 100),
            smellRange: traits.smellRange || this.randomTrait(30, 80),
            sensoryType: traits.sensoryType || (Math.random() > 0.5 ? 'vision' : 'smell'),
            
            // Reproduction type - genetic trait that determines how species reproduces
            reproductionType: traits.reproductionType || (Math.random() > 0.7 ? 'asexual' : 'sexual'),
            
            // Dietary type - genetic trait that determines what organism can eat
            dietType: traits.dietType || this.randomDietType(),
            
            // Behavioral traits
            timidity: traits.timidity !== undefined ? traits.timidity : this.randomTrait(0, 1), // 0=bold, 1=timid
            pheromoneType: traits.pheromoneType || this.randomPheromoneType(),
            pheromoneStrength: traits.pheromoneStrength || this.randomTrait(0.3, 1.0),
            
            // Flocking behavior (normal rarity mutation)
            hasFlocking: traits.hasFlocking !== undefined ? traits.hasFlocking : (Math.random() < 0.15), // 15% chance of flocking
            flockingStrength: traits.flockingStrength || this.randomTrait(0.3, 1.0), // How strongly they flock
            flockingRange: traits.flockingRange || this.randomTrait(30, 80), // Detection range for flocking
            
            // Mating energy cost - percentage of total energy required for mating
            matingEnergyCost: traits.matingEnergyCost || this.randomTrait(0.15, 0.45), // 15-45% of total energy
            
            // Body structure traits
            bodySegments: traits.bodySegments || Math.floor(this.randomTrait(1, 5)), // 1-4 segments
            armorThickness: traits.armorThickness || this.randomTrait(0, 1), // 0=no armor, 1=heavy armor
            
            // Growth traits (reduced scale to 10% of previous)
            growthRate: traits.growthRate || this.randomTrait(0.05, 0.2), // How fast organism grows (reduced from 0.5-2.0)
            maturityAge: traits.maturityAge || this.randomTrait(50, 150) // Age at which organism reaches full size
        };
        
        // Growth system - organisms start small and grow
        this.currentBodySize = this.traits.maxBodySize * 0.2; // Start at 20% of max size
        this.growthProgress = 0; // 0 = newborn, 1 = fully mature
        this.foodEatenSinceLastGrowth = 0;
        this.growthThreshold = 5; // Amount of food needed for growth spurt
        
        // State variables
        this.direction = Math.random() * Math.PI * 2;
        this.velocityX = 0; // For flocking behavior
        this.velocityY = 0; // For flocking behavior
        this.targetX = null;
        this.targetY = null;
        this.state = 'wandering'; // wandering, seeking_food, seeking_mate, reproducing, fleeing, hunting, seeking_safety
        this.reproductionCooldown = 0;
        this.huntingCooldown = 0;
        this.lastReproduction = 0;
        
        // Satiation system
        this.satiation = 50; // 0-100, affects behavior priorities
        this.maxSatiation = 100;
        this.hungerThreshold = 30; // Below this, prioritize food
        this.safetyThreshold = 70; // Above this, seek safety/mates
        this.lastMeal = 0;
        
        // Behavioral state
        this.fearLevel = 0; // 0-100, affects fleeing behavior
        this.nearbyThreat = null;
        this.preferredCompanions = []; // Cache of nearby same-type organisms
        
        // Pheromone and social behavior state
        this.pheromoneTrail = [];
        this.lastPheromoneRelease = 0;
        this.nearbySpeciesMembers = [];
        
        // Visual properties
        this.opacity = 0; // Start with fade-in effect
        this.pulsePhase = Math.random() * Math.PI * 2;
        
        // Fade effects
        this.fadeState = 'fading_in'; // 'fading_in', 'normal', 'fading_out'
        this.fadeTimer = 0;
        this.fadeDuration = 60; // 1 second at 60fps
        this.isDying = false;
    }
    
    randomTrait(min, max) {
        return min + Math.random() * (max - min);
    }
    
    randomColor() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43', '#ee5a24', '#0984e3', '#6c5ce7', '#a29bfe'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    randomShape() {
        const shapes = ['circle', 'oval', 'triangle', 'square', 'diamond', 'hexagon'];
        return shapes[Math.floor(Math.random() * shapes.length)];
    }
    
    randomPattern() {
        const patterns = ['solid', 'stripes', 'spots', 'gradient', 'rings'];
        return patterns[Math.floor(Math.random() * patterns.length)];
    }
        update(environment) {
        try {
            this.age++;
            this.reproductionCooldown = Math.max(0, this.reproductionCooldown - 1);
            this.huntingCooldown = Math.max(0, this.huntingCooldown - 1);
            this.lastMeal++;
            
            // Energy consumption based on activity and efficiency
            const baseConsumption = 0.15;
            const movementCost = (this.traits.speed || 1) * 0.02;
            const ageCost = this.age * 0.0002;
            
            // Body structure affects energy consumption
            const bodySegmentCost = (this.traits.bodySegments || 1) * 0.03; // More segments = more energy
            const armorCost = (this.traits.armorThickness || 0) * 0.04; // Armor is heavy and costly
            
            const totalConsumption = (baseConsumption + movementCost + ageCost + bodySegmentCost + armorCost) / this.getEffectiveEnergyEfficiency();
            
            this.energy -= totalConsumption;
            
            // Growth system - organisms grow over time based on food and age
            this.updateGrowth();
            
            // Update behavior state
            this.updateState(environment);
            
            // Execute behavior
            this.executeBehavior(environment);
            
            // Update visual effects and fade states
            this.updateFadeEffects();
            
            // Check for death conditions and trigger fade-out if dying
            if (!this.isAlive() && !this.isDying) {
                this.startDying();
            }
            
            // Return true if still alive or still fading out
            return this.isAlive() || this.fadeState === 'fading_out';
        } catch (error) {
            console.error('Error updating organism:', error);
            return false; // Kill organism if it causes errors
        }
    }
    
    updateGrowth() {
        // Calculate growth progress based on age and maturity
        const ageProgress = Math.min(1, this.age / this.traits.maturityAge);
        
        // Food-based growth - organisms need food to grow
        let foodGrowthBonus = 0;
        if (this.foodEatenSinceLastGrowth >= this.growthThreshold) {
            foodGrowthBonus = 0.1; // Growth spurt from eating enough food
            this.foodEatenSinceLastGrowth = 0; // Reset food counter
        }
        
        // Growth rate affected by energy level (well-fed organisms grow faster)
        const energyMultiplier = Math.min(1.5, this.energy / 100); // Up to 50% bonus for high energy
        const growthIncrement = (this.traits.growthRate * 0.01 * energyMultiplier) + foodGrowthBonus;
        
        // Update growth progress (combination of age and food availability)
        this.growthProgress = Math.min(1, Math.max(ageProgress, this.growthProgress + growthIncrement));
        
        // Calculate current body size based on growth progress
        const minSize = this.traits.maxBodySize * 0.2; // Start at 20% of max
        const maxSize = this.traits.maxBodySize;
        this.currentBodySize = minSize + (maxSize - minSize) * this.growthProgress;
    }
    
    updateFadeEffects() {
        this.fadeTimer++;
        
        switch (this.fadeState) {
            case 'fading_in':
                // Fade in from 0 to 1 over fadeDuration
                this.opacity = Math.min(1, this.fadeTimer / this.fadeDuration);
                if (this.fadeTimer >= this.fadeDuration) {
                    this.fadeState = 'normal';
                    this.opacity = 1;
                }
                break;
                
            case 'normal':
                // Normal pulsing effect
                this.pulsePhase += 0.1;
                this.opacity = 0.7 + 0.3 * Math.sin(this.pulsePhase);
                break;
                
            case 'fading_out':
                // Fade out from 1 to 0 over fadeDuration
                const fadeProgress = this.fadeTimer / this.fadeDuration;
                this.opacity = Math.max(0, 1 - fadeProgress);
                break;
        }
    }
    
    startDying() {
        this.isDying = true;
        this.fadeState = 'fading_out';
        this.fadeTimer = 0;
    }
    
    updateState(environment) {
        // Update satiation based on energy and time since last meal
        this.updateSatiation();
        
        // Detect nearby threats and companions
        this.assessEnvironment(environment);
        
        // Priority-based state determination with satiation system
        
        // Highest Priority: Immediate survival threats
        if (this.nearbyThreat && this.traits.dietType === 'herbivore') {
            this.state = 'fleeing';
            this.fearLevel = Math.min(100, this.fearLevel + 10);
            return;
        }
        
        // High Priority: Hunting when hungry (carnivores only)
        if (this.satiation < this.hungerThreshold && 
            this.traits.dietType === 'carnivore' && 
            this.huntingCooldown === 0) {
            this.state = 'hunting';
            return;
        }
        
        // High Priority: Food seeking when hungry
        if (this.satiation < this.hungerThreshold) {
            this.state = 'seeking_food';
            return;
        }
        
        // Medium Priority: Reproduction when well-fed
        if (this.satiation > this.safetyThreshold && 
            this.energy > this.traits.reproductionThreshold && 
            this.reproductionCooldown === 0 && 
            this.age > 30) {
            this.state = 'seeking_mate';
            return;
        }
        
        // Low Priority: Seek safety/companions when well-fed
        if (this.satiation > this.safetyThreshold && this.preferredCompanions.length > 0) {
            this.state = 'seeking_safety';
            return;
        }
        
        // Default: Wander while staying near same type
        this.state = 'wandering';
        
        // Gradually reduce fear when no threats present
        this.fearLevel = Math.max(0, this.fearLevel - 2);
    }
    
    updateSatiation() {
        // Satiation decreases over time
        this.satiation = Math.max(0, this.satiation - 0.2);
        
        // Satiation decreases faster with activity
        const activityCost = this.state === 'hunting' ? 0.3 : 
                           this.state === 'fleeing' ? 0.4 : 0.1;
        this.satiation = Math.max(0, this.satiation - activityCost);
        
        // Energy affects satiation decay rate
        if (this.energy < 30) {
            this.satiation = Math.max(0, this.satiation - 0.3); // Faster hunger when low energy
        }
    }
    
    assessEnvironment(environment) {
        // Find nearby threats (predators)
        this.nearbyThreat = null;
        if (this.traits.dietType === 'herbivore') {
            for (const other of environment.organisms) {
                if (other === this || !other.isAlive()) continue;
                
                const distance = this.distanceTo(other);
                if (distance < 60 && 
                    (other.traits.dietType === 'carnivore' || other.traits.dietType === 'omnivore') &&
                    other.currentBodySize >= this.currentBodySize * 0.7) {
                    this.nearbyThreat = other;
                    break;
                }
            }
        }
        
        // Find preferred companions (same type organisms)
        this.preferredCompanions = [];
        for (const other of environment.organisms) {
            if (other === this || !other.isAlive()) continue;
            
            const distance = this.distanceTo(other);
            if (distance < 80 && this.isSameSpeciesType(other)) {
                this.preferredCompanions.push(other);
            }
        }
    }
    
    isSameSpeciesType(other) {
        // Check if other organism exists and has traits
        if (!other || !other.traits) return false;
        
        // Organisms are same type if they share multiple key traits
        const colorSimilarity = this.colorSimilarity(this.traits.primaryColor, other.traits.primaryColor);
        const sizeSimilarity = Math.abs(this.currentBodySize - other.currentBodySize) < 4;
        const shapeSimilarity = this.traits.bodyShape === other.traits.bodyShape;
        const dietSimilarity = this.traits.dietType === other.traits.dietType;
        
        // Must share at least 3 traits to be considered same type
        const similarities = [colorSimilarity > 0.6, sizeSimilarity, shapeSimilarity, dietSimilarity];
        return similarities.filter(Boolean).length >= 3;
    }
    
    executeBehavior(environment) {
        switch (this.state) {
            case 'seeking_food':
                this.seekFood(environment);
                break;
            case 'seeking_mate':
                this.seekMate(environment);
                break;
            case 'fleeing':
                this.flee(environment);
                break;
            case 'hunting':
                this.hunt(environment);
                break;
            case 'seeking_safety':
                this.seekSafety(environment);
                break;
            case 'wandering':
            default:
                this.wanderNearSameType(environment);
                break;
        }
        
        // Apply flocking behavior if organism has flocking trait
        if (this.traits.hasFlocking) {
            this.applyFlockingBehavior(environment);
        }
        
        // Apply movement
        this.move(environment);
        
        // Try to eat food
        this.tryEat(environment);
        
        // Try to hunt other organisms (carnivores and omnivores)
        this.tryHunt(environment);
        
        // Update social behavior and pheromone communication
        this.updateSocialBehavior(environment);
        
        // Try asexual reproduction if very successful
        this.tryAsexualReproduction(environment);
    }
    
    seekFood(environment) {
        if (this.traits.hasEyes && this.traits.sensoryType === 'vision') {
            // Vision-based food seeking - can see food directly
            this.seekFoodByVision(environment);
        } else {
            // Smell-based food seeking - must triangulate
            this.seekFoodBySmell(environment);
        }
    }
    
    seekFoodByVision(environment) {
        // Organisms with eyes can see food within their vision range
        const visibleFood = environment.food.filter(food => {
            const distance = this.distanceTo(food);
            return distance <= this.traits.visionRange;
        });
        
        if (visibleFood.length > 0) {
            // Move directly toward the nearest visible food
            const nearestFood = visibleFood.reduce((nearest, food) => {
                return this.distanceTo(food) < this.distanceTo(nearest) ? food : nearest;
            });
            
            this.targetX = nearestFood.x;
            this.targetY = nearestFood.y;
            this.moveTowardsTarget();
        } else {
            this.wander();
        }
    }
    
    seekFoodBySmell(environment) {
        // Organisms without eyes must use smell and triangulation
        const smellableFood = environment.food.filter(food => {
            const distance = this.distanceTo(food);
            return distance <= this.traits.smellRange;
        });
        
        if (smellableFood.length > 0) {
            // Use triangulation behavior - move in a pattern to locate food
            if (!this.smellMemory) {
                this.smellMemory = {
                    lastPosition: { x: this.x, y: this.y },
                    lastSmellStrength: 0,
                    searchPattern: Math.random() * Math.PI * 2
                };
            }
            
            // Calculate current smell strength (inverse of distance to nearest food)
            const nearestFood = smellableFood.reduce((nearest, food) => {
                return this.distanceTo(food) < this.distanceTo(nearest) ? food : nearest;
            });
            
            const currentSmellStrength = 1 / (this.distanceTo(nearestFood) + 1);
            
            if (currentSmellStrength > this.smellMemory.lastSmellStrength) {
                // Smell is getting stronger, continue in this direction
                this.targetX = this.x + Math.cos(this.direction) * 20;
                this.targetY = this.y + Math.sin(this.direction) * 20;
            } else {
                // Smell is getting weaker, change direction
                this.smellMemory.searchPattern += 0.3;
                this.direction = this.smellMemory.searchPattern;
                this.targetX = this.x + Math.cos(this.direction) * 15;
                this.targetY = this.y + Math.sin(this.direction) * 15;
            }
            
            this.smellMemory.lastSmellStrength = currentSmellStrength;
            this.smellMemory.lastPosition = { x: this.x, y: this.y };
            this.moveTowardsTarget();
        } else {
            this.wander();
        }
    }
    
    seekMate(environment) {
        const nearestMate = this.findNearestMate(environment);
        if (nearestMate) {
            this.targetX = nearestMate.x;
            this.targetY = nearestMate.y;
            this.moveTowardsTarget();
            
            // Try to reproduce if close enough
            if (this.distanceTo(nearestMate) < 10) {
                this.tryReproduce(nearestMate, environment);
            }
        } else {
            this.wanderNearSameType(environment);
        }
    }
    
    flee(environment) {
        if (this.nearbyThreat) {
            // Move directly away from the threat
            const dx = this.x - this.nearbyThreat.x;
            const dy = this.y - this.nearbyThreat.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 0) {
                // Set target away from threat
                const fleeDistance = 100;
                this.targetX = this.x + (dx / distance) * fleeDistance;
                this.targetY = this.y + (dy / distance) * fleeDistance;
                this.moveTowardsTarget();
                
                // Boost speed when fleeing
                this.direction = Math.atan2(dy, dx);
            }
        } else {
            // No immediate threat, seek safety with same type
            this.seekSafety(environment);
        }
    }
    
    hunt(environment) {
        // Carnivores hunt herbivores when hungry
        const prey = this.findNearestPrey(environment);
        if (prey) {
            this.targetX = prey.x;
            this.targetY = prey.y;
            this.moveTowardsTarget();
            
            // Try to catch prey if close enough
            if (this.distanceTo(prey) < 12) {
                this.tryHunt(environment);
            }
        } else {
            // No prey found, seek food normally
            this.seekFood(environment);
        }
    }
    
    seekSafety(environment) {
        // Move towards the center of nearby same-type organisms
        if (this.preferredCompanions.length > 0) {
            let centerX = 0, centerY = 0;
            for (const companion of this.preferredCompanions) {
                centerX += companion.x;
                centerY += companion.y;
            }
            centerX /= this.preferredCompanions.length;
            centerY /= this.preferredCompanions.length;
            
            this.targetX = centerX;
            this.targetY = centerY;
            this.moveTowardsTarget();
        } else {
            this.wanderNearSameType(environment);
        }
    }
    
    wanderNearSameType(environment) {
        // Enhanced wandering that tries to stay near same-type organisms
        if (this.preferredCompanions.length > 0) {
            // Bias wandering towards companions
            const companion = this.preferredCompanions[Math.floor(Math.random() * this.preferredCompanions.length)];
            const dx = companion.x - this.x;
            const dy = companion.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 40) {
                // Move closer to companion
                this.direction += (Math.atan2(dy, dx) - this.direction) * 0.3;
            } else if (distance < 20) {
                // Move away if too close
                this.direction += (Math.atan2(-dy, -dx) - this.direction) * 0.2;
            } else {
                // Normal wandering near companions
                this.wander();
            }
        } else {
            // Standard wandering when no companions nearby
            this.wander();
        }
    }
    
    findNearestPrey(environment) {
        let nearest = null;
        let minDistance = Infinity;
        
        for (const organism of environment.organisms) {
            if (organism !== this && 
                organism.isAlive() && 
                organism.traits.dietType === 'herbivore' &&
                organism.currentBodySize <= this.currentBodySize * 1.2) {
                
                const distance = this.distanceTo(organism);
                if (distance < minDistance && distance < 80) {
                    minDistance = distance;
                    nearest = organism;
                }
            }
        }
        
        return nearest;
    }
    
    wander() {
        // Random walk with some momentum
        if (Math.random() < 0.1) {
            this.direction += (Math.random() - 0.5) * 0.5;
        }
        
        // Occasional random direction change
        if (Math.random() < 0.05) {
            this.direction = Math.random() * Math.PI * 2;
        }
    }
    
    moveTowardsTarget() {
        if (this.targetX !== null && this.targetY !== null) {
            const dx = this.targetX - this.x;
            const dy = this.targetY - this.y;
            this.direction = Math.atan2(dy, dx);
        }
    }
    
    move(environment) {
        this.prevX = this.x;
        this.prevY = this.y;
        
        // Use effective speed that accounts for body segments and armor
        const effectiveSpeed = this.getEffectiveSpeed();
        const energyMultiplier = this.energy / 100;
        const speed = effectiveSpeed * energyMultiplier;
        
        // Normal directional movement
        let moveX = Math.cos(this.direction) * speed;
        let moveY = Math.sin(this.direction) * speed;
        
        // Add flocking velocity if organism has flocking behavior
        if (this.traits.hasFlocking) {
            moveX += this.velocityX;
            moveY += this.velocityY;
            
            // Update direction based on combined movement for visual consistency
            if (moveX !== 0 || moveY !== 0) {
                this.direction = Math.atan2(moveY, moveX);
            }
            
            // Decay flocking velocity to prevent accumulation
            this.velocityX *= 0.9;
            this.velocityY *= 0.9;
        }
        
        this.x += moveX;
        this.y += moveY;
        
        // Wrap around world boundaries
        this.x = (this.x + environment.width) % environment.width;
        this.y = (this.y + environment.height) % environment.height;
    }
    
    findNearestFood(environment) {
        let nearest = null;
        let minDistance = Infinity;
        
        for (const food of environment.food) {
            const distance = this.distanceToPoint(food.x, food.y);
            if (distance < minDistance && distance < 100) {
                minDistance = distance;
                nearest = food;
            }
        }
        
        return nearest;
    }
    
    findNearestMate(environment) {
        let nearest = null;
        let minDistance = Infinity;
        
        for (const organism of environment.organisms) {
            if (organism !== this && 
                organism.state === 'seeking_mate' && 
                organism.reproductionCooldown === 0) {
                const distance = this.distanceTo(organism);
                if (distance < minDistance && distance < 50) {
                    minDistance = distance;
                    nearest = organism;
                }
            }
        }
        
        return nearest;
    }
    
    tryEat(environment) {
        // Herbivores and omnivores can eat plant food
        if (this.traits.dietType === 'herbivore' || this.traits.dietType === 'omnivore') {
            const nearbyFood = environment.food.filter(food => {
                return this.distanceToPoint(food.x, food.y) < 8;
            });
            
            if (nearbyFood.length > 0) {
                const food = nearbyFood[0];
                const energyGain = food.energy * this.getEffectiveEnergyEfficiency();
                this.energy = Math.min(this.maxEnergy, this.energy + energyGain);
                
                // Update satiation system
                this.satiation = Math.min(this.maxSatiation, this.satiation + energyGain * 2);
                this.lastMeal = 0;
                
                // Track food eaten for growth system
                this.foodEatenSinceLastGrowth += food.energy;
                
                // Remove eaten food
                const index = environment.food.indexOf(food);
                if (index > -1) {
                    environment.food.splice(index, 1);
                }
            }
        }
    }
    
    tryHunt(environment) {
        // Carnivores and omnivores can hunt other organisms
        if (this.traits.dietType === 'carnivore' || this.traits.dietType === 'omnivore') {
            const nearbyPrey = environment.organisms.filter(organism => {
                return organism !== this && 
                       organism.isAlive() && 
                       organism.traits.dietType === 'herbivore' &&
                       organism.currentBodySize <= this.currentBodySize * 1.2 &&
                       this.distanceTo(organism) < 12;
            });
            
            if (nearbyPrey.length > 0) {
                const prey = nearbyPrey[0];
                
                // Calculate hunting success based on size, aggression, and armor
                const sizeAdvantage = this.currentBodySize / prey.currentBodySize;
                const aggressionBonus = this.traits.aggression / 100;
                const armorPenalty = prey.traits.armor / 100;
                
                const huntingChance = Math.min(0.8, (sizeAdvantage * 0.4 + aggressionBonus * 0.3) - armorPenalty * 0.2);
                
                if (Math.random() < huntingChance) {
                    // Successful hunt
                    const energyGain = prey.currentBodySize * 3; // More energy from hunting
                    this.energy = Math.min(this.maxEnergy, this.energy + energyGain);
                    
                    // Update satiation system - hunting provides more satiation
                    this.satiation = Math.min(this.maxSatiation, this.satiation + energyGain * 1.5);
                    this.lastMeal = 0;
                    
                    // Track food eaten for growth system
                    this.foodEatenSinceLastGrowth += energyGain;
                    
                    // Kill the prey
                    prey.startDying();
                    
                    // Set hunting cooldown
                    this.huntingCooldown = 30;
                }
            }
        }
    }
    
    updateSocialBehavior(environment) {
        // Find nearby organisms of the same species (similar traits)
        this.nearbySpeciesMembers = environment.organisms.filter(other => {
            if (other === this || !other.isAlive()) return false;
            
            const distance = this.distanceTo(other);
            const detectionRange = 60;
            
            if (distance > detectionRange) return false;
            
            // Consider organisms with similar traits as same species
            const colorSimilarity = this.colorSimilarity(other);
            const sizeSimilarity = Math.abs(this.traits.bodySize - other.traits.bodySize) < 2;
            const dietSimilarity = this.traits.dietType === other.traits.dietType;
            
            return colorSimilarity > 0.7 && sizeSimilarity && dietSimilarity;
        });
        
        // Apply timidity/boldness behavior
        this.applyTimidityBehavior(environment);
        
        // Handle pheromone communication
        this.handlePheromones(environment);
    }
    
    colorSimilarity(color1, color2) {
        // Simple color similarity check (could be improved)
        if (!color1 || !color2) return 0;
        return color1 === color2 ? 1.0 : 0.3;
    }
    
    applyTimidityBehavior(environment) {
        const timidityLevel = this.traits.timidity;
        const nearbyCount = this.nearbySpeciesMembers.length;
        
        if (timidityLevel > 0.6) { // Timid organisms
            if (nearbyCount < 2) {
                // Seek safety in numbers - move toward species members
                const nearestMember = this.findNearestSpeciesMember();
                if (nearestMember) {
                    this.targetX = nearestMember.x;
                    this.targetY = nearestMember.y;
                    this.state = 'seeking_safety';
                }
            }
            // Timid organisms have reduced exploration range
            this.explorationRange = 30 * (1 - timidityLevel);
        } else if (timidityLevel < 0.4) { // Bold organisms
            // Bold organisms explore further and take more risks
            this.explorationRange = 80 * (1 - timidityLevel);
            
            // Bold organisms are more likely to venture away from the group
            if (nearbyCount > 3 && Math.random() < 0.1) {
                this.wanderAwayFromGroup();
            }
        }
    }
    
    findNearestSpeciesMember() {
        if (this.nearbySpeciesMembers.length === 0) return null;
        
        return this.nearbySpeciesMembers.reduce((nearest, current) => {
            return this.distanceTo(current) < this.distanceTo(nearest) ? current : nearest;
        });
    }
    
    wanderAwayFromGroup() {
        // Calculate direction away from group center
        if (this.nearbySpeciesMembers.length === 0) return;
        
        let avgX = 0, avgY = 0;
        this.nearbySpeciesMembers.forEach(member => {
            avgX += member.x;
            avgY += member.y;
        });
        avgX /= this.nearbySpeciesMembers.length;
        avgY /= this.nearbySpeciesMembers.length;
        
        // Move away from group center
        const awayDirection = Math.atan2(this.y - avgY, this.x - avgX);
        this.direction = awayDirection + (Math.random() - 0.5) * 0.5;
    }
    
    handlePheromones(environment) {
        const currentTime = this.age;
        
        // Release pheromones based on type and situation
        if (this.traits.pheromoneType !== 'none' && 
            currentTime - this.lastPheromoneRelease > 30) {
            
            this.releasePheromone(environment);
            this.lastPheromoneRelease = currentTime;
        }
        
        // Respond to nearby pheromones
        this.respondToPheromones(environment);
    }
    
    releasePheromone(environment) {
        const pheromone = {
            x: this.x,
            y: this.y,
            type: this.traits.pheromoneType,
            strength: this.traits.pheromoneStrength,
            age: 0,
            maxAge: 200,
            sourceId: this.id,
            sourceSpecies: {
                primaryColor: this.traits.primaryColor,
                dietType: this.traits.dietType,
                bodySize: this.traits.bodySize
            }
        };
        
        // Determine when to release different pheromone types
        let shouldRelease = false;
        
        switch (this.traits.pheromoneType) {
            case 'mating':
                shouldRelease = this.state === 'seeking_mate' && this.energy > 60;
                break;
            case 'danger':
                shouldRelease = this.nearbyPredators(environment).length > 0;
                break;
            case 'food':
                shouldRelease = this.nearbyFood(environment).length > 0 && this.energy > 80;
                break;
        }
        
        if (shouldRelease) {
            if (!environment.pheromones) environment.pheromones = [];
            environment.pheromones.push(pheromone);
        }
    }
    
    nearbyPredators(environment) {
        return environment.organisms.filter(other => {
            if (other === this || !other.isAlive()) return false;
            
            const distance = this.distanceTo(other);
            const isPredator = (other.traits.dietType === 'carnivore' || other.traits.dietType === 'omnivore') &&
                             other.traits.bodySize >= this.traits.bodySize * 0.8;
            
            return distance < 50 && isPredator;
        });
    }
    
    nearbyFood(environment) {
        return environment.food.filter(food => {
            return this.distanceToPoint(food.x, food.y) < 40;
        });
    }
    
    applyFlockingBehavior(environment) {
        // Find nearby similar organisms for flocking
        const flockmates = this.findFlockmates(environment);
        
        if (flockmates.length === 0) return;
        
        // Calculate the three Boids behaviors
        const separation = this.calculateSeparation(flockmates);
        const alignment = this.calculateAlignment(flockmates);
        const cohesion = this.calculateCohesion(flockmates);
        
        // Apply flocking forces to velocity with strength modifier
        const strength = this.traits.flockingStrength;
        
        this.velocityX += (separation.x * 1.5 + alignment.x * 1.0 + cohesion.x * 1.0) * strength * 0.1;
        this.velocityY += (separation.y * 1.5 + alignment.y * 1.0 + cohesion.y * 1.0) * strength * 0.1;
        
        // Limit velocity to prevent excessive speed
        const maxFlockingSpeed = this.getEffectiveSpeed() * 0.8;
        const currentSpeed = Math.sqrt(this.velocityX * this.velocityX + this.velocityY * this.velocityY);
        if (currentSpeed > maxFlockingSpeed) {
            this.velocityX = (this.velocityX / currentSpeed) * maxFlockingSpeed;
            this.velocityY = (this.velocityY / currentSpeed) * maxFlockingSpeed;
        }
    }
    
    findFlockmates(environment) {
        const flockmates = [];
        const range = this.traits.flockingRange;
        
        for (const other of environment.organisms) {
            if (other === this || !other.isAlive()) continue;
            
            const distance = this.distanceTo(other);
            if (distance > range) continue;
            
            // Check if organisms are similar enough to flock together
            if (this.isSimilarForFlocking(other)) {
                flockmates.push({
                    organism: other,
                    distance: distance
                });
            }
        }
        
        return flockmates;
    }
    
    isSimilarForFlocking(other) {
        // Organisms flock if they share similar traits
        const colorSimilarity = this.colorSimilarity(this.traits.primaryColor, other.traits.primaryColor);
        const sizeSimilarity = Math.abs(this.currentBodySize - other.currentBodySize) < 3;
        const shapeSimilarity = this.traits.bodyShape === other.traits.bodyShape;
        const dietSimilarity = this.traits.dietType === other.traits.dietType;
        
        // Must have at least 2 similar traits to flock together
        const similarities = [colorSimilarity > 0.7, sizeSimilarity, shapeSimilarity, dietSimilarity];
        return similarities.filter(Boolean).length >= 2;
    }
    
    calculateSeparation(flockmates) {
        const separationForce = { x: 0, y: 0 };
        const separationRadius = 15; // Minimum distance to maintain
        
        for (const flockmate of flockmates) {
            if (flockmate.distance < separationRadius) {
                const dx = this.x - flockmate.organism.x;
                const dy = this.y - flockmate.organism.y;
                const distance = flockmate.distance;
                
                // Stronger separation force when closer
                const force = (separationRadius - distance) / separationRadius;
                separationForce.x += (dx / distance) * force;
                separationForce.y += (dy / distance) * force;
            }
        }
        
        return separationForce;
    }
    
    calculateAlignment(flockmates) {
        const alignmentForce = { x: 0, y: 0 };
        
        if (flockmates.length === 0) return alignmentForce;
        
        // Average the velocities of nearby flockmates
        for (const flockmate of flockmates) {
            const other = flockmate.organism;
            alignmentForce.x += other.velocityX || Math.cos(other.direction);
            alignmentForce.y += other.velocityY || Math.sin(other.direction);
        }
        
        alignmentForce.x /= flockmates.length;
        alignmentForce.y /= flockmates.length;
        
        // Normalize the alignment force
        const magnitude = Math.sqrt(alignmentForce.x * alignmentForce.x + alignmentForce.y * alignmentForce.y);
        if (magnitude > 0) {
            alignmentForce.x /= magnitude;
            alignmentForce.y /= magnitude;
        }
        
        return alignmentForce;
    }
    
    calculateCohesion(flockmates) {
        const cohesionForce = { x: 0, y: 0 };
        
        if (flockmates.length === 0) return cohesionForce;
        
        // Calculate center of mass of flockmates
        let centerX = 0, centerY = 0;
        for (const flockmate of flockmates) {
            centerX += flockmate.organism.x;
            centerY += flockmate.organism.y;
        }
        
        centerX /= flockmates.length;
        centerY /= flockmates.length;
        
        // Move towards center of mass
        const dx = centerX - this.x;
        const dy = centerY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 0) {
            cohesionForce.x = dx / distance;
            cohesionForce.y = dy / distance;
        }
        
        return cohesionForce;
    }
    
    respondToPheromones(environment) {
        if (!environment.pheromones) return;
        
        const nearbyPheromones = environment.pheromones.filter(pheromone => {
            const distance = this.distanceToPoint(pheromone.x, pheromone.y);
            const isFromSameSpecies = this.isSameSpecies(pheromone.sourceSpecies);
            
            return distance < 80 && isFromSameSpecies && pheromone.sourceId !== this.id;
        });
        
        nearbyPheromones.forEach(pheromone => {
            this.respondToPheromone(pheromone);
        });
    }
    
    isSameSpecies(otherSpecies) {
        return this.traits.primaryColor === otherSpecies.primaryColor &&
               this.traits.dietType === otherSpecies.dietType &&
               Math.abs(this.traits.bodySize - otherSpecies.bodySize) < 2;
    }
    
    respondToPheromone(pheromone) {
        const responseStrength = pheromone.strength * (1 - this.traits.timidity * 0.5);
        
        switch (pheromone.type) {
            case 'mating':
                if (this.state === 'seeking_mate' && Math.random() < responseStrength) {
                    this.targetX = pheromone.x;
                    this.targetY = pheromone.y;
                }
                break;
            case 'danger':
                if (Math.random() < responseStrength) {
                    // Move away from danger pheromone
                    const awayDirection = Math.atan2(this.y - pheromone.y, this.x - pheromone.x);
                    this.direction = awayDirection;
                    this.state = 'fleeing';
                }
                break;
            case 'food':
                if (this.state === 'seeking_food' && Math.random() < responseStrength) {
                    this.targetX = pheromone.x;
                    this.targetY = pheromone.y;
                }
                break;
        }
    }
    
    tryAsexualReproduction(environment) {
        // Only organisms with asexual reproduction genetics can reproduce asexually
        if (this.traits.reproductionType !== 'asexual') {
            return false;
        }
        
        // Basic reproduction requirements
        if (this.reproductionCooldown > 0 || this.energy < 60 || this.age < 30) {
            return false;
        }
        
        try {
            // Calculate asexual reproduction cost (higher than sexual - 1.5x the mating energy cost)
            const reproductionCost = this.maxEnergy * this.traits.matingEnergyCost * 1.5;
            if (this.energy < reproductionCost) {
                return false;
            }
            
            // Create offspring through asexual reproduction (self-cloning with mutations)
            const offspring = this.createAsexualOffspring(environment);
            if (offspring) {
                environment.organisms.push(offspring);
                
                // Pay reproduction cost based on mating energy cost trait
                this.energy -= reproductionCost;
                
                // Set cooldown
                this.reproductionCooldown = 150; // Longer cooldown for asexual reproduction
                this.lastReproduction = this.age;
                
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('Error in asexual reproduction:', error);
            return false;
        }
    }

    tryReproduce(mate, environment) {
        try {
            if (!mate || this.reproductionCooldown > 0 || mate.reproductionCooldown > 0) {
                return false;
            }
            
            // Calculate mating energy cost based on traits (percentage of max energy)
            const thisReproductionCost = this.maxEnergy * this.traits.matingEnergyCost;
            const mateReproductionCost = mate.maxEnergy * mate.traits.matingEnergyCost;
            
            if (this.energy < thisReproductionCost || mate.energy < mateReproductionCost) {
                return false;
            }
            
            // Create offspring
            const offspring = this.createOffspring(mate, environment);
            if (offspring) {
                environment.organisms.push(offspring);
                
                // Pay reproduction cost based on individual mating energy cost traits
                this.energy -= thisReproductionCost;
                mate.energy -= mateReproductionCost;
                
                // Set cooldowns
                this.reproductionCooldown = 100;
                mate.reproductionCooldown = 100;
                
                this.lastReproduction = this.age;
                mate.lastReproduction = mate.age;
                
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('Error in reproduction:', error);
            return false;
        }
    }
    
    createOffspring(mate, environment) {
        // Find safe spawn location
        const spawnX = this.x + (Math.random() - 0.5) * 30;
        const spawnY = this.y + (Math.random() - 0.5) * 30;
        
        // Inherit and mutate traits
        const inheritedTraits = this.inheritTraits(mate, environment.mutationRate);
        
        return new Organism(spawnX, spawnY, inheritedTraits);
    }
    
    createAsexualOffspring(environment) {
        // Find safe spawn location near parent
        const angle = Math.random() * Math.PI * 2;
        const distance = 15 + Math.random() * 20; // Spawn nearby for clustering
        const spawnX = this.x + Math.cos(angle) * distance;
        const spawnY = this.y + Math.sin(angle) * distance;
        
        // Clone traits with mutations (higher mutation rate for asexual reproduction)
        const clonedTraits = this.cloneTraitsWithMutation(environment.mutationRate * 1.5);
        
        return new Organism(spawnX, spawnY, clonedTraits);
    }
    
    inheritTraits(mate, mutationRate) {
        const newTraits = {
            generation: Math.max(this.generation, mate.generation) + 1
        };
        
        // Inherit each trait from one parent or the other, with possible mutation
        for (const trait in this.traits) {
            if (trait === 'primaryColor' || trait === 'secondaryColor') {
                // Color inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate) {
                    newTraits[trait] = this.randomColor();
                }
            } else if (trait === 'bodyShape') {
                // Shape inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.3) { // Lower mutation rate for shape
                    newTraits[trait] = this.randomShape();
                }
            } else if (trait === 'pattern') {
                // Pattern inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.3) {
                    newTraits[trait] = this.randomPattern();
                }
            } else if (trait === 'sensoryType') {
                // Sensory type inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.2) {
                    newTraits[trait] = Math.random() > 0.5 ? 'vision' : 'smell';
                }
            } else if (trait === 'reproductionType') {
                // Reproduction type inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.1) { // Very rare mutation
                    newTraits[trait] = Math.random() > 0.5 ? 'asexual' : 'sexual';
                }
            } else if (trait === 'dietType') {
                // Diet type inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.15) { // Moderate mutation rate
                    newTraits[trait] = this.randomDietType();
                }
            } else if (trait === 'pheromoneType') {
                // Pheromone type inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.2) { // Moderate mutation rate
                    newTraits[trait] = this.randomPheromoneType();
                }
            } else if (trait === 'hasFlocking') {
                // Flocking trait inheritance with normal mutation (can appear or disappear)
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.3) { // Normal mutation rate (30% of base rate)
                    newTraits[trait] = Math.random() < 0.15; // 15% chance of gaining flocking
                }
            } else if (trait === 'bodySegments') {
                // Body segments inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.3) { // Moderate mutation rate for body structure
                    const currentSegments = newTraits[trait];
                    const change = Math.random() < 0.5 ? -1 : 1;
                    newTraits[trait] = Math.max(1, Math.min(4, currentSegments + change));
                }
            } else if (trait === 'maxBodySize') {
                // Max body size inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.3) { // Moderate mutation rate for size
                    const currentSize = newTraits[trait];
                    const change = (Math.random() - 0.5) * 3.0; // Can change by up to ±1.5
                    newTraits[trait] = Math.max(2, Math.min(15, currentSize + change)); // Range 2-15 for size variation
                }
            } else if (trait === 'growthRate') {
                // Growth rate inheritance with possible mutation (reduced scale to 10%)
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.2) { // Lower mutation rate for growth rate
                    const currentRate = newTraits[trait];
                    const change = (Math.random() - 0.5) * 0.04; // Reduced from 0.4 to 0.04 (10% scale)
                    newTraits[trait] = Math.max(0.03, Math.min(0.3, currentRate + change)); // Reduced from 0.3-3.0 to 0.03-0.3
                }
            } else if (trait === 'maturityAge') {
                // Maturity age inheritance with possible mutation
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.2) { // Lower mutation rate for maturity age
                    const currentAge = newTraits[trait];
                    const change = (Math.random() - 0.5) * 40; // Can change by up to ±20
                    newTraits[trait] = Math.max(30, Math.min(200, currentAge + change)); // Range 30-200
                }
            } else if (typeof this.traits[trait] === 'boolean') {
                // Boolean traits (hasEyes, hasSpikes, hasTail, hasStripes)
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                if (Math.random() < mutationRate * 0.4) {
                    newTraits[trait] = Math.random() > 0.5;
                }
            } else if (typeof this.traits[trait] === 'number') {
                // Numerical traits - blend with mutation
                const parentValue = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
                let newValue = parentValue;
                
                if (Math.random() < mutationRate) {
                    const mutationStrength = 0.15;
                    const mutation = (Math.random() - 0.5) * mutationStrength * parentValue;
                    newValue = Math.max(0.1, parentValue + mutation);
                }
                
                newTraits[trait] = newValue;
            } else {
                // String and other traits
                newTraits[trait] = Math.random() < 0.5 ? this.traits[trait] : mate.traits[trait];
            }
        }
        
        return newTraits;
    }
    
    cloneTraitsWithMutation(mutationRate) {
        const clonedTraits = {
            generation: this.generation + 1
        };
        
        // Clone each trait with possible mutation
        for (const trait in this.traits) {
            if (trait === 'primaryColor' || trait === 'secondaryColor') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate) {
                    clonedTraits[trait] = this.randomColor();
                }
            } else if (trait === 'bodyShape') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.3) {
                    clonedTraits[trait] = this.randomShape();
                }
            } else if (trait === 'pattern') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.3) {
                    clonedTraits[trait] = this.randomPattern();
                }
            } else if (trait === 'sensoryType') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.2) {
                    clonedTraits[trait] = Math.random() > 0.5 ? 'vision' : 'smell';
                }
            } else if (trait === 'reproductionType') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.1) { // Very rare mutation
                    clonedTraits[trait] = Math.random() > 0.5 ? 'asexual' : 'sexual';
                }
            } else if (trait === 'dietType') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.15) { // Moderate mutation rate
                    clonedTraits[trait] = this.randomDietType();
                }
            } else if (trait === 'pheromoneType') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.2) { // Moderate mutation rate
                    clonedTraits[trait] = this.randomPheromoneType();
                }
            } else if (trait === 'hasFlocking') {
                // Flocking trait inheritance with normal mutation (can appear or disappear)
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.3) { // Normal mutation rate (30% of base rate)
                    clonedTraits[trait] = Math.random() < 0.15; // 15% chance of gaining flocking
                }
            } else if (trait === 'bodySegments') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.3) { // Moderate mutation rate for body structure
                    const currentSegments = this.traits[trait];
                    const change = Math.random() < 0.5 ? -1 : 1;
                    clonedTraits[trait] = Math.max(1, Math.min(4, currentSegments + change));
                }
            } else if (trait === 'maxBodySize') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.3) { // Moderate mutation rate for size
                    const currentSize = this.traits[trait];
                    const change = (Math.random() - 0.5) * 3.0; // Can change by up to ±1.5
                    clonedTraits[trait] = Math.max(2, Math.min(15, currentSize + change)); // Range 2-15 for size variation
                }
            } else if (trait === 'growthRate') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.2) { // Lower mutation rate for growth rate
                    const currentRate = this.traits[trait];
                    const change = (Math.random() - 0.5) * 0.04; // Reduced from 0.4 to 0.04 (10% scale)
                    clonedTraits[trait] = Math.max(0.03, Math.min(0.3, currentRate + change)); // Reduced from 0.3-3.0 to 0.03-0.3
                }
            } else if (trait === 'maturityAge') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.2) { // Lower mutation rate for maturity age
                    const currentAge = this.traits[trait];
                    const change = (Math.random() - 0.5) * 40; // Can change by up to ±20
                    clonedTraits[trait] = Math.max(30, Math.min(200, currentAge + change)); // Range 30-200
                }
            } else if (typeof this.traits[trait] === 'boolean') {
                clonedTraits[trait] = this.traits[trait];
                if (Math.random() < mutationRate * 0.4) {
                    clonedTraits[trait] = Math.random() > 0.5;
                }
            } else if (typeof this.traits[trait] === 'number') {
                let newValue = this.traits[trait];
                if (Math.random() < mutationRate) {
                    const mutationStrength = 0.2; // Higher mutation for asexual reproduction
                    const mutation = (Math.random() - 0.5) * mutationStrength * this.traits[trait];
                    newValue = Math.max(0.1, this.traits[trait] + mutation);
                }
                clonedTraits[trait] = newValue;
            } else {
                clonedTraits[trait] = this.traits[trait];
            }
        }
        
        return clonedTraits;
    }
    
    distanceTo(other) {
        return this.distanceToPoint(other.x, other.y);
    }
    
    distanceToPoint(x, y) {
        const dx = this.x - x;
        const dy = this.y - y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    isAlive() {
        return this.energy > 0 && this.age < this.traits.lifespan;
    }
    
    getDisplayInfo() {
        return {
            id: this.id,
            age: this.age,
            generation: this.generation,
            energy: Math.round(this.energy),
            state: this.state,
            traits: {
                speed: this.traits.speed.toFixed(2),
                energyEfficiency: this.traits.energyEfficiency.toFixed(2),
                lifespan: Math.round(this.traits.lifespan),
                size: this.traits.size.toFixed(1),
                bodySegments: this.traits.bodySegments,
                armorThickness: this.traits.armorThickness.toFixed(2)
            }
        };
    }
    
    // Body structure gameplay effects
    getEffectiveEnergyEfficiency() {
        let efficiency = this.traits.energyEfficiency || 1;
        
        // More body segments provide better food processing efficiency
        const segmentBonus = (this.traits.bodySegments || 1) * 0.1;
        efficiency += segmentBonus;
        
        // Armor reduces efficiency due to weight
        const armorPenalty = (this.traits.armorThickness || 0) * 0.15;
        efficiency -= armorPenalty;
        
        return Math.max(0.3, efficiency); // Minimum efficiency
    }
    
    getEffectiveSpeed() {
        let speed = this.traits.speed || 1;
        
        // More body segments make organism slower
        const segmentPenalty = (this.traits.bodySegments || 1) * 0.15;
        speed -= segmentPenalty;
        
        // Armor makes organism much slower
        const armorPenalty = (this.traits.armorThickness || 0) * 0.3;
        speed -= armorPenalty;
        
        // Longer bodies are more flexible but slightly slower due to drag
        const lengthPenalty = (this.traits.bodyLength || 1) * 0.1;
        speed -= lengthPenalty;
        
        return Math.max(0.2, speed); // Minimum speed
    }
    
    getDefenseRating() {
        let defense = 0;
        
        // More body segments provide some defense through size
        defense += (this.traits.bodySegments || 1) * 0.2;
        
        // Armor provides significant defense
        defense += (this.traits.armorThickness || 0) * 0.8;
        
        // Longer bodies are harder to hit but more vulnerable when caught
        const lengthBonus = (this.traits.bodyLength || 1) * 0.1;
        defense += lengthBonus;
        
        return defense;
    }
    
    getAttackPower() {
        let attack = this.traits.aggressiveness || 0;
        
        // Larger organisms (more segments) are more powerful
        attack += (this.traits.bodySegments || 1) * 0.15;
        
        // Armor provides some attack bonus through weight
        attack += (this.traits.armorThickness || 0) * 0.1;
        
        // Longer bodies can strike from further away and wrap around prey
        attack += (this.traits.bodyLength || 1) * 0.12;
        
        return attack;
    }
    
    getFoodRequirement() {
        let requirement = 1.0;
        
        // More body segments require more food
        requirement += (this.traits.bodySegments || 1) * 0.2;
        
        // Longer bodies require more food to maintain
        requirement += (this.traits.bodyLength || 1) * 0.15;
        
        // Armor increases food requirement
        requirement += (this.traits.armorThickness || 0) * 0.15;
        
        return requirement;
    }
    
    randomShape() {
        const shapes = ['circle', 'triangle', 'square', 'diamond', 'hexagon'];
        return shapes[Math.floor(Math.random() * shapes.length)];
    }
    
    randomPattern() {
        const patterns = ['solid', 'striped', 'spotted', 'gradient'];
        return patterns[Math.floor(Math.random() * patterns.length)];
    }
    
    randomDietType() {
        const rand = Math.random();
        if (rand < 0.5) return 'herbivore';      // 50% herbivores
        else if (rand < 0.8) return 'omnivore';  // 30% omnivores  
        else return 'carnivore';                 // 20% carnivores
    }
    
    randomPheromoneType() {
        const types = ['mating', 'danger', 'food', 'none'];
        const rand = Math.random();
        if (rand < 0.3) return 'mating';    // 30% mating pheromones
        else if (rand < 0.5) return 'danger';  // 20% danger pheromones
        else if (rand < 0.7) return 'food';    // 20% food pheromones
        else return 'none';                     // 30% no pheromones
    }
}

# 🎛️ Parameter Reference Guide

## Overview
This guide provides detailed explanations of all simulation parameters, their effects, and recommended values for different scenarios.

## Population Parameters

### Initial Population
- **Range**: 10 - 200 organisms
- **Default**: 50
- **Effect**: Starting number of organisms when simulation begins
- **Recommendations**:
  - **Small (10-30)**: Study founder effects, genetic bottlenecks
  - **Medium (40-80)**: Balanced evolution and stability
  - **Large (100-200)**: High genetic diversity, complex dynamics

### Carrying Capacity
- **Range**: 50 - 500 organisms
- **Default**: 200
- **Effect**: Maximum sustainable population before overcrowding penalties
- **Recommendations**:
  - **Low (50-100)**: Intense competition, strong selection
  - **Medium (150-300)**: Moderate competition, stable populations
  - **High (400-500)**: Minimal competition, genetic drift effects

## Organism Trait Parameters

### Movement Speed
- **Range**: 0.5 - 5.0 units/frame
- **Default**: 2.0
- **Effect**: How fast organisms move through the world
- **Energy Cost**: Higher speed = higher energy consumption
- **Trade-offs**:
  - **Fast (3.0+)**: Better food finding, higher energy cost
  - **Slow (1.0-)**: Energy efficient, may starve in competition
- **Evolution Pressure**: Food scarcity favors optimal speed balance

### Energy Efficiency
- **Range**: 0.5 - 2.0 multiplier
- **Default**: 1.0
- **Effect**: Multiplier for energy consumption rates
- **Recommendations**:
  - **Low (0.5-0.8)**: High energy costs, strong survival pressure
  - **Medium (0.9-1.2)**: Balanced energy usage
  - **High (1.5-2.0)**: Very efficient, reduces selection pressure

### Reproduction Rate
- **Range**: 0.01 - 0.10 probability per frame
- **Default**: 0.05
- **Effect**: Chance of reproduction when conditions are met
- **Requirements**: Energy > reproduction threshold, mate nearby
- **Trade-offs**:
  - **Low (0.01-0.03)**: Slow population growth, longer generations
  - **High (0.07-0.10)**: Rapid growth, potential overpopulation

### Lifespan
- **Range**: 100 - 1000 frames
- **Default**: 500
- **Effect**: Maximum age before natural death
- **Implications**:
  - **Short (100-300)**: Fast generation turnover, rapid evolution
  - **Long (700-1000)**: Slow evolution, stable populations
- **Interaction**: Works with reproduction rate to determine generation time

## Environmental Parameters

### Food Abundance
- **Range**: 0.1 - 2.0 spawn rate multiplier
- **Default**: 1.0
- **Effect**: Rate at which food appears in the world
- **Maximum Food**: Base 100 × abundance multiplier
- **Scenarios**:
  - **Scarce (0.1-0.5)**: Starvation pressure, efficiency selection
  - **Moderate (0.6-1.4)**: Balanced resource availability
  - **Abundant (1.5-2.0)**: Minimal resource pressure

### Mutation Rate
- **Range**: 0.0 - 0.10 probability per trait per birth
- **Default**: 0.02
- **Effect**: Chance of genetic changes in offspring
- **Mutation Strength**: ±10% of parent trait value
- **Recommendations**:
  - **None (0.0)**: No evolution, study inheritance only
  - **Low (0.01)**: Slow, realistic evolution
  - **Medium (0.02-0.04)**: Observable evolution
  - **High (0.05-0.10)**: Rapid evolution, potential genetic load

## Parameter Interactions

### Speed vs Efficiency Trade-off
- Fast organisms find food quickly but consume more energy
- Efficient organisms survive longer but may lose in competition
- Optimal balance depends on food abundance and competition

### Population Size vs Mutation Rate
- Large populations: Lower mutation rates still provide variation
- Small populations: Higher mutation rates prevent genetic stagnation
- Very high mutation + small population = potential extinction

### Lifespan vs Reproduction Rate
- Long lifespan + low reproduction = stable, slow evolution
- Short lifespan + high reproduction = rapid, unstable evolution
- Balance determines generation overlap and selection intensity

## Scenario-Specific Recommendations

### Studying Natural Selection
```
Initial Population: 50-100
Food Abundance: 0.6-0.8 (moderate scarcity)
Mutation Rate: 0.02-0.03
Speed Range: Allow variation (1.0-4.0)
Efficiency Range: Allow variation (0.7-1.3)
```

### Observing Genetic Drift
```
Initial Population: 20-30 (small)
Food Abundance: 1.5-2.0 (abundant)
Mutation Rate: 0.01-0.02 (low)
Carrying Capacity: 100-150
Long Lifespan: 700-1000
```

### Rapid Evolution Studies
```
Mutation Rate: 0.05-0.08 (high)
Short Lifespan: 200-400
High Reproduction: 0.07-0.10
Variable Environment: Change food abundance during simulation
```

### Population Dynamics
```
Initial Population: 80-120
Carrying Capacity: 150-200 (close to initial)
Moderate Parameters: All defaults
Focus: Observe population cycles and stability
```

## Advanced Parameter Combinations

### Boom-Bust Cycles
- High reproduction rate (0.08+)
- Moderate carrying capacity (150-200)
- Medium food abundance (0.8-1.0)
- Creates population oscillations

### Evolutionary Arms Race
- Start with competition preset
- Gradually reduce food abundance
- Observe trait optimization over time

### Founder Effect Simulation
- Start with 5-10 organisms (very small)
- High carrying capacity (300+)
- Abundant food (1.5+)
- Observe genetic bottleneck recovery

### Adaptive Radiation
- Start with default parameters
- After 20+ generations, increase carrying capacity dramatically
- Add environmental heterogeneity (future feature)

## Parameter Validation

### Stable Simulation Requirements
- Reproduction rate × lifespan > 50 (ensures reproduction opportunity)
- Food abundance > 0.3 (prevents immediate starvation)
- Initial population < carrying capacity (prevents immediate overcrowding)

### Interesting Evolution Requirements
- Mutation rate > 0.01 (provides variation)
- Some selection pressure (food abundance < 1.5)
- Population size 20+ (genetic diversity)

## Troubleshooting Parameters

### All Organisms Die Quickly
- **Increase**: Food abundance, energy efficiency, lifespan
- **Decrease**: Movement speed, reproduction rate
- **Check**: Initial population vs carrying capacity ratio

### No Evolution Observed
- **Increase**: Mutation rate, selection pressure (reduce food)
- **Decrease**: Population size (stronger drift effects)
- **Time**: Run simulation longer (50+ generations)

### Population Explodes Uncontrollably
- **Decrease**: Reproduction rate, food abundance
- **Increase**: Energy costs (reduce efficiency)
- **Adjust**: Carrying capacity to match desired population

### Simulation Too Slow/Fast
- **Performance**: Reduce population size, visual effects
- **Evolution Speed**: Adjust mutation rate, lifespan
- **Observation**: Use step mode for detailed analysis

## Experimental Design Tips

### Controlled Experiments
1. Change only one parameter at a time
2. Run multiple replicates with same settings
3. Use consistent starting conditions
4. Record results systematically

### Comparative Studies
- Run identical simulations with different parameter values
- Compare final trait distributions
- Analyze population survival rates
- Document evolutionary trajectories

### Long-term Studies
- Save simulation states at regular intervals
- Track trait evolution over many generations
- Look for evolutionary trends and patterns
- Export data for statistical analysis

---

**Remember**: The most interesting results often come from parameter combinations that create moderate selection pressure - not too easy (no evolution) and not too hard (extinction)!

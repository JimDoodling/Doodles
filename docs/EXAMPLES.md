# 🧪 Example Experiments and Scenarios

## Introduction
This guide provides step-by-step instructions for conducting interesting experiments with the Cellular Life Simulator. Each example demonstrates specific evolutionary or ecological concepts.

## Basic Experiments

### Experiment 1: Natural Selection in Action
**Objective**: Observe how environmental pressure selects for beneficial traits

**Setup**:
1. Load "Default" preset
2. Let simulation run for 10-15 generations
3. Note average speed and efficiency values
4. Change Food Abundance to 0.4 (create scarcity)
5. Continue for another 15 generations

**Expected Results**:
- Initial population should be diverse
- After food scarcity: organisms become more energy efficient
- Average speed may decrease (energy conservation)
- Population size should stabilize at lower level

**Key Observations**:
- Which traits become more common?
- How long does adaptation take?
- Does population recover after adaptation?

### Experiment 2: Genetic Drift vs Natural Selection
**Objective**: Compare evolution in large vs small populations

**Setup A (Large Population)**:
1. Initial Population: 150
2. Carrying Capacity: 400
3. Food Abundance: 1.5 (abundant)
4. Mutation Rate: 0.02
5. Run for 30 generations

**Setup B (Small Population)**:
1. Initial Population: 15
2. Carrying Capacity: 40
3. Food Abundance: 1.5 (abundant)
4. Mutation Rate: 0.02
5. Run for 30 generations

**Expected Results**:
- Large population: Traits remain close to optimal values
- Small population: Random trait changes (genetic drift)
- Small population shows more variation between runs

### Experiment 3: Mutation Rate Effects
**Objective**: Understand the role of mutation in evolution

**Setup**: Run three simulations with identical parameters except:
- Simulation A: Mutation Rate 0.01 (low)
- Simulation B: Mutation Rate 0.03 (medium)
- Simulation C: Mutation Rate 0.07 (high)

**Other Parameters**:
- Initial Population: 50
- Food Abundance: 0.7 (moderate scarcity)
- Run each for 25 generations

**Expected Results**:
- Low mutation: Slow, steady evolution
- Medium mutation: Balanced evolution and stability
- High mutation: Rapid changes, possible instability

## Intermediate Experiments

### Experiment 4: Population Bottleneck
**Objective**: Study genetic bottlenecks and recovery

**Procedure**:
1. Start with "Paradise" preset (large population)
2. Run until population reaches 200+
3. Switch to "Survival" preset (creates bottleneck)
4. Wait until population drops below 20
5. Switch back to "Paradise" preset
6. Observe recovery

**Key Observations**:
- How much genetic diversity is lost?
- Which traits help survival during bottleneck?
- How long does recovery take?
- Are recovered populations different from originals?

### Experiment 5: Evolutionary Arms Race
**Objective**: Observe continuous adaptation to changing conditions

**Procedure**:
1. Start with default parameters
2. Every 10 generations, reduce Food Abundance by 0.1
3. Continue until Food Abundance reaches 0.3
4. Record trait changes at each step

**Expected Pattern**:
- Gradual increase in energy efficiency
- Possible decrease in speed (energy conservation)
- Population size adjustments
- Continuous adaptation pressure

### Experiment 6: Founder Effect
**Objective**: Study evolution from very small starting populations

**Setup**:
1. Initial Population: 5 (very small)
2. Carrying Capacity: 200
3. Food Abundance: 1.2
4. Mutation Rate: 0.03 (slightly higher to maintain diversity)
5. Run for 40+ generations

**Variations**:
- Try multiple runs with same parameters
- Compare final populations between runs
- Note which traits become fixed by chance

## Advanced Experiments

### Experiment 7: Speed vs Efficiency Trade-off
**Objective**: Find optimal balance between speed and efficiency

**Setup**:
1. Create organisms with extreme traits:
   - Group A: High speed (4.0), low efficiency (0.6)
   - Group B: Low speed (1.0), high efficiency (1.4)
2. Use debug console to add specific organisms
3. Vary food abundance and observe which strategy wins

**Debug Commands**:
```javascript
// Add fast, inefficient organisms
for(let i = 0; i < 25; i++) {
    CellularLife.simulation().addOrganism(
        Math.random() * 800, 
        Math.random() * 600, 
        {speed: 4.0, energyEfficiency: 0.6}
    );
}

// Add slow, efficient organisms
for(let i = 0; i < 25; i++) {
    CellularLife.simulation().addOrganism(
        Math.random() * 800, 
        Math.random() * 600, 
        {speed: 1.0, energyEfficiency: 1.4}
    );
}
```

### Experiment 8: Cyclical Environment
**Objective**: Study adaptation to changing environments

**Procedure**:
1. Start with abundant food (2.0)
2. Every 15 generations, alternate between:
   - Abundant period: Food Abundance 2.0
   - Scarce period: Food Abundance 0.4
3. Run for 60+ generations (4+ cycles)

**Expected Results**:
- Organisms adapt to average conditions
- Possible evolution of behavioral flexibility
- Population cycles matching environmental cycles

### Experiment 9: Multiple Trait Selection
**Objective**: Observe selection on multiple traits simultaneously

**Setup**:
1. Start with diverse population (Default preset)
2. Create complex selection pressure:
   - Moderate food scarcity (0.6)
   - High carrying capacity pressure (set capacity = current population)
   - Medium mutation rate (0.03)
3. Track multiple traits over time

**Analysis**:
- Which traits evolve together?
- Are there trait correlations?
- Do some traits reach optimal values faster?

## Classroom Activities

### Activity 1: Hypothesis Testing
**For Students**: Before running experiments, have students predict:
- Which traits will increase/decrease?
- How long adaptation will take?
- What final population size will be?

**Compare predictions to results and discuss differences**

### Activity 2: Data Collection Project
**Setup**: Students run standardized experiments and pool data
1. Each student runs same experiment 3 times
2. Record final trait values and population sizes
3. Combine class data to see variation between runs
4. Calculate averages and discuss statistical significance

### Activity 3: Design Your Own Experiment
**Challenge**: Students design experiments to test specific hypotheses
- Provide research question templates
- Guide experimental design process
- Have students present results to class

## Research Applications

### Population Genetics Studies
- Test Hardy-Weinberg equilibrium violations
- Study genetic drift in different population sizes
- Examine mutation-selection balance

### Evolutionary Biology Research
- Model adaptive radiations
- Study evolutionary rescue scenarios
- Test predictions of evolutionary theory

### Ecology Applications
- Examine carrying capacity effects
- Study population dynamics
- Model resource competition

## Data Analysis Tips

### Statistical Measures to Track
- **Mean trait values**: Central tendency over time
- **Trait variance**: Genetic diversity measures
- **Population size**: Demographic changes
- **Generation time**: Evolutionary speed

### Graphing Suggestions
- **Time series**: Trait values over generations
- **Scatter plots**: Trait correlations
- **Histograms**: Trait distributions
- **Box plots**: Variation between experimental runs

### Export and Analysis
1. Use CSV export for quantitative analysis
2. Import data into spreadsheet software
3. Create custom graphs and statistical analyses
4. Compare results across different experiments

## Troubleshooting Experiments

### Common Issues and Solutions

**Experiment Runs Too Fast**:
- Reduce simulation speed
- Use step mode for detailed observation
- Pause frequently to record data

**All Organisms Die**:
- Increase food abundance slightly
- Reduce initial population
- Check parameter combinations for viability

**No Clear Results**:
- Run experiment longer (more generations)
- Increase selection pressure
- Try multiple replicates

**Results Don't Match Expectations**:
- Check parameter settings
- Consider random effects (genetic drift)
- Verify experimental setup
- Try different starting conditions

## Advanced Analysis Techniques

### Comparing Experimental Runs
1. Run same experiment multiple times
2. Calculate mean and standard deviation of results
3. Use statistical tests to compare treatments
4. Account for random variation in conclusions

### Long-term Evolution Studies
1. Save simulation states at regular intervals
2. Track trait evolution over many generations
3. Look for evolutionary trends and patterns
4. Identify periods of rapid vs gradual change

### Parameter Sensitivity Analysis
1. Systematically vary one parameter at a time
2. Measure effect on evolutionary outcomes
3. Identify which parameters have strongest effects
4. Create parameter response curves

---

**Remember**: The best experiments often come from your own curiosity! Use these examples as starting points, then modify them to test your own hypotheses about evolution and population dynamics.

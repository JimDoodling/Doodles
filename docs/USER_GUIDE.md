# 📖 Cellular Life Simulator - User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Understanding the Interface](#understanding-the-interface)
3. [Simulation Controls](#simulation-controls)
4. [Parameter Explanations](#parameter-explanations)
5. [Preset Scenarios](#preset-scenarios)
6. [Data Analysis](#data-analysis)
7. [Advanced Features](#advanced-features)
8. [Troubleshooting](#troubleshooting)

## Getting Started

### First Launch
1. Open `index.html` in your web browser
2. You'll see a welcome message with quick instructions
3. The simulation starts paused - click "▶️ Start" to begin
4. Watch organisms appear and begin their life cycles

### Basic Workflow
1. **Observe**: Watch the initial population behavior
2. **Experiment**: Adjust parameters to see changes
3. **Analyze**: Monitor statistics and population trends
4. **Save**: Export interesting results for later analysis

## Understanding the Interface

### Main Simulation Area
- **Canvas**: The main world where organisms live and interact
- **Control Buttons**: Play/pause, reset, step-by-step mode
- **Speed Slider**: Adjust simulation speed from 1x to 10x

### Statistics Panel
- **Population**: Current number of living organisms
- **Generation**: Highest generation number reached
- **Average Age**: Mean age of all living organisms
- **Food Available**: Current food items in the world

### Control Panel
Organized into sections for easy parameter adjustment:
- Population Settings
- Organism Traits
- Environment Controls
- Preset Scenarios
- Save/Load Options

### Population Graph
Real-time visualization of population changes over time

## Simulation Controls

### Keyboard Shortcuts
- **Space**: Play/Pause simulation
- **Ctrl+R**: Reset simulation
- **Ctrl+S**: Save simulation state
- **Ctrl+O**: Load simulation state
- **↑/↓ Arrows**: Increase/decrease speed

### Mouse Interactions
- **Shift+Click**: Add organism at cursor location
- **Ctrl+Click**: Add food at cursor location
- **Regular Click**: (Future feature: Select organism for details)

### Control Buttons
- **▶️ Start/⏸️ Pause**: Toggle simulation running state
- **🔄 Reset**: Clear all organisms and restart
- **⏭️ Step**: Advance one simulation frame (useful for detailed observation)

## Parameter Explanations

### Population Settings

#### Initial Population (10-200)
- Number of organisms created when simulation starts
- Higher values create more genetic diversity
- Lower values show founder effects more clearly

#### Carrying Capacity (50-500)
- Maximum sustainable population size
- When exceeded, organisms face increased energy costs
- Simulates environmental resource limitations

### Organism Traits

#### Movement Speed (0.5-5.0)
- How fast organisms move through the world
- Faster movement costs more energy
- Affects food finding and mate seeking efficiency

#### Energy Efficiency (0.5-2.0)
- How efficiently organisms use energy for survival
- Higher values mean less energy consumption
- Critical for survival in resource-scarce environments

#### Reproduction Rate (0.01-0.10)
- Probability of reproduction when conditions are met
- Higher rates lead to faster population growth
- Balanced against energy costs of reproduction

#### Lifespan (100-1000)
- Maximum age organisms can reach
- Longer lifespans allow more reproduction opportunities
- Affects generation turnover rate

### Environment Controls

#### Food Abundance (0.1-2.0)
- Rate at which food appears in the world
- Lower values create selection pressure for efficiency
- Higher values support larger populations

#### Mutation Rate (0-0.10)
- Probability of genetic changes in offspring
- Higher rates increase evolutionary speed
- Too high can be detrimental (genetic load)

## Preset Scenarios

### 🌱 Default
**Best for**: First-time users, general exploration
- Balanced parameters for stable evolution
- Moderate selection pressure
- Good for learning basic concepts

### ⚡ Fast Evolution
**Best for**: Observing rapid evolutionary changes
- High mutation rate accelerates evolution
- Shorter lifespans increase generation turnover
- Resource scarcity creates strong selection

### 💀 Survival Mode
**Best for**: Studying adaptation under pressure
- Very limited resources
- High energy efficiency becomes crucial
- Only the most adapted organisms survive

### 🌺 Paradise
**Best for**: Observing genetic drift, population growth
- Abundant resources reduce selection pressure
- Large populations can be sustained
- Shows evolution without strong environmental pressure

### ⚔️ Competition
**Best for**: Studying competitive dynamics
- High population density
- Limited carrying capacity
- Demonstrates competitive exclusion principles

### 🗺️ Exploration
**Best for**: Movement and foraging behavior
- Scattered food sources
- Rewards efficient movement patterns
- Shows spatial adaptation strategies

## Data Analysis

### Real-time Statistics
Monitor these key metrics during simulation:

- **Population Trends**: Growth, decline, or stability
- **Generation Progress**: Rate of evolutionary turnover
- **Age Distribution**: Population structure insights
- **Resource Utilization**: Food consumption patterns

### Population Graph
- **X-axis**: Time progression
- **Y-axis**: Population size
- **Patterns**: Look for cycles, crashes, recoveries

### Export Options

#### JSON Export
Complete simulation state including:
- All organism data and traits
- Environmental parameters
- Historical statistics
- Useful for backup and sharing

#### CSV Export
Simplified data for analysis in spreadsheet software:
- Population over time
- Average trait values
- Generation statistics
- Perfect for creating custom graphs

## Advanced Features

### Custom Presets
1. Adjust parameters to desired values
2. Click "💾 Save State" to create custom preset
3. Share preset files with others
4. Build collections of interesting scenarios

### Performance Optimization
The simulator automatically adjusts quality based on performance:
- **High Performance**: Full visual effects, long trails
- **Medium Performance**: Reduced effects, shorter trails
- **Low Performance**: Minimal effects, basic rendering

### Debug Console
Open browser developer tools and use `window.CellularLife.debug`:

```javascript
// Add 20 organisms
CellularLife.debug.addOrganisms(20);

// Add 50 food items
CellularLife.debug.addFood(50);

// Get current statistics
CellularLife.debug.getStats();

// Export all data
CellularLife.debug.exportData();
```

## Troubleshooting

### Common Issues

#### Simulation Runs Too Slowly
- Reduce population size
- Lower speed setting
- Close other browser tabs
- Try a different browser (Chrome recommended)

#### All Organisms Die Quickly
- Increase food abundance
- Reduce energy consumption (increase efficiency)
- Lower initial population
- Try "Paradise" preset first

#### No Evolution Observed
- Increase mutation rate
- Add selection pressure (reduce food)
- Run simulation longer
- Try "Fast Evolution" preset

#### Browser Compatibility Issues
- Use modern browser (Chrome 60+, Firefox 55+)
- Enable JavaScript
- Clear browser cache
- Disable ad blockers that might interfere

### Performance Tips
- **Optimal Population**: 50-200 organisms
- **Browser**: Chrome or Firefox for best performance
- **System**: Close unnecessary applications
- **Settings**: Reduce visual effects if needed

### Getting Help
1. Check this user guide first
2. Try different presets to isolate issues
3. Use browser developer console for error messages
4. Reset simulation if behavior seems stuck

## Educational Applications

### Biology Concepts Demonstrated
- **Natural Selection**: Survival of the fittest
- **Genetic Drift**: Random changes in small populations
- **Founder Effects**: Evolution from small starting groups
- **Bottleneck Effects**: Population crashes and recovery
- **Adaptive Radiation**: Diversification in new environments

### Classroom Activities
1. **Hypothesis Testing**: Predict evolution outcomes
2. **Data Collection**: Record and analyze population data
3. **Comparative Studies**: Run multiple scenarios
4. **Long-term Studies**: Observe evolution over many generations

### Research Applications
- Population dynamics modeling
- Evolutionary algorithm testing
- Complex systems behavior
- Educational tool development

---

**Remember**: Evolution is a gradual process. Give your simulations time to develop interesting patterns, and don't be afraid to experiment with different parameter combinations!

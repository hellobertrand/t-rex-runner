import { NeuralNetwork } from './neural-network.js';

export class GeneticAlgorithm {
  constructor(popSize, inputCount, hiddenCount, outputCount) {
    this.popSize = popSize;
    this.inputCount = inputCount;
    this.hiddenCount = hiddenCount;
    this.outputCount = outputCount;
    this.population = [];
  }

  initialize() {
    this.population = [];
    for (let i = 0; i < this.popSize; i++) {
      const brain = new NeuralNetwork(this.inputCount, this.hiddenCount, this.outputCount);
      this.population.push({ brain, fitness: 0 });
    }
  }

  evolve() {
    this.population.sort((a, b) => b.fitness - a.fitness);
    const survivors = this.population.slice(0, this.popSize / 2);

    const newPop = [];
    for (let i = 0; i < this.popSize; i++) {
      const parent = survivors[Math.floor(Math.random() * survivors.length)];
      const child = parent.brain.copy();
      child.mutate();
      newPop.push({ brain: child, fitness: 0 });
    }

    this.population = newPop;
  }
}
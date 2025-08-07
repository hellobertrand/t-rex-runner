import { GeneticAlgorithm } from './genetic-algorithm.js';

const POPULATION_SIZE = 20;
const INPUTS = 2; // [distance, speed]
const HIDDEN = 6;
const OUTPUTS = 1;

export const GA = new GeneticAlgorithm(POPULATION_SIZE, INPUTS, HIDDEN, OUTPUTS);
GA.initialize();
let currentIndex = 0;

function getNearestObstacle(tRex, obstacles) {
  if (!obstacles || !obstacles.length) return null;
  // garde seulement ceux devant le dino
  const ahead = obstacles.filter(o => {
    const x = Array.isArray(o.xPos) ? Math.min(...o.xPos) : o.xPos;
    return x > tRex.xPos;
  });
  if (!ahead.length) return null;
  // le plus proche
  return ahead.sort((a, b) => {
    const ax = Array.isArray(a.xPos) ? Math.min(...a.xPos) : a.xPos;
    const bx = Array.isArray(b.xPos) ? Math.min(...b.xPos) : b.xPos;
    return ax - bx;
  })[0];
}


export function controlTrex(tRex, obstacles, speed) {
  const dino = GA.population[currentIndex];
  if (!dino) return;

  const obstacle = getNearestObstacle(tRex, obstacles);
  if (!obstacle) return;

  const ox = Array.isArray(obstacle.xPos) ? Math.min(...obstacle.xPos) : obstacle.xPos;
  const distance = ox - tRex.xPos;

  // normalisation stable
  const W = (this && this.dimensions && this.dimensions.WIDTH) ? this.dimensions.WIDTH : 600;
  const inputs = [
    isFinite(distance) ? Math.max(0, Math.min(distance / W, 1)) : 1,
    isFinite(speed) ? Math.min(speed / 12, 1) : 0
  ];

  const [jump] = dino.brain.predict(inputs);

  if (jump > 0.5 && distance < 120) {
    tRex.startJump(speed);
  }
}

export function setFitness(score) {
  GA.population[currentIndex].fitness = score;
  currentIndex++;
  if (currentIndex >= GA.population.length) {
    GA.evolve();
    currentIndex = 0;
  }
}
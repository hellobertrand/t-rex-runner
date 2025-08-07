export class NeuralNetwork {
  constructor(inputCount, hiddenCount, outputCount) {
    this.inputCount = inputCount;
    this.hiddenCount = hiddenCount;
    this.outputCount = outputCount;

    // Random weights
    this.inputWeights = Array.from({ length: hiddenCount }, () =>
      Array.from({ length: inputCount }, () => Math.random() * 2 - 1)
    );
    this.outputWeights = Array.from({ length: outputCount }, () =>
      Array.from({ length: hiddenCount }, () => Math.random() * 2 - 1)
    );
  }

  // Activation function
  static sigmoid(x) {
    return 1 / (1 + Math.exp(-x));
  }

  predict(inputs) {
    if (inputs.some(x => isNaN(x))) {
      console.error("Invalid inputs to neural network:", inputs);
      return [0]; // Par défaut : ne pas sauter
    }
    const hidden = this.inputWeights.map(weights =>
      NeuralNetwork.sigmoid(weights.reduce((sum, w, i) => sum + w * inputs[i], 0))
    );
    const output = this.outputWeights.map(weights =>
      NeuralNetwork.sigmoid(weights.reduce((sum, w, i) => sum + w * hidden[i], 0))
    );
    return output;
  }

  copy() {
    const clone = new NeuralNetwork(this.inputCount, this.hiddenCount, this.outputCount);
    clone.inputWeights = this.inputWeights.map(row => [...row]);
    clone.outputWeights = this.outputWeights.map(row => [...row]);
    return clone;
  }

  mutate(rate = 0.1) {
    const mutateValue = v => (Math.random() < rate ? v + (Math.random() * 2 - 1) * 0.5 : v);
    this.inputWeights = this.inputWeights.map(row => row.map(mutateValue));
    this.outputWeights = this.outputWeights.map(row => row.map(mutateValue));
  }
}
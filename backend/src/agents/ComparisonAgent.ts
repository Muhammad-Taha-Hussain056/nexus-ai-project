import { DiscoveryAgent } from './DiscoveryAgent.js';

export class ComparisonAgent {
  private discoveryAgent: DiscoveryAgent;

  constructor() {
    this.discoveryAgent = new DiscoveryAgent();
  }

  public compareModels(modelId1: string, modelId2: string) {
    const m1 = this.discoveryAgent.getModelById(modelId1);
    const m2 = this.discoveryAgent.getModelById(modelId2);

    if (!m1 || !m2) {
      throw new Error("One or both models not found for comparison.");
    }

    // Generate comparison data dynamically
    return {
      model1: m1,
      model2: m2,
      comparisonSpecs: [
        { feature: 'Context Window', val1: '128k', val2: '200k' },
        { feature: 'Multimodal', val1: m1.tags.includes('Vision') ? 'Yes' : 'No', val2: m2.tags.includes('Vision') ? 'Yes' : 'No' },
        { feature: 'Pricing', val1: m1.price, val2: m2.price }
      ]
    };
  }
}

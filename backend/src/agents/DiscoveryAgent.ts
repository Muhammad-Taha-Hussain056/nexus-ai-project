import { v4 as uuidv4 } from 'uuid';
import {
  AgentReasoningStep,
  AgentExplanation,
  AgentResult
} from './types.js';
import {
  FilterByCapabilitySkill,
  RankByRelevanceSkill,
  SkillRegistry,
  createDefaultSkillRegistry,
  ModelData
} from './skills.js';

/**
 * AI Model data structure for the marketplace.
 */
export interface AIModel {
  id: string;
  name: string;
  org: string;
  description: string;
  tags: string[];
  price: string;
  badges: string[];
  stars: number;
}

/**
 * Parameters for model discovery.
 */
export interface DiscoveryParams {
  query?: string;
  category?: string;
  capabilities?: string[];
  limit?: number;
}

/**
 * Mock model database.
 * In a real implementation, this would come from an external API or database.
 */
const mockModels: AIModel[] = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o (Vision)',
    org: 'OpenAI',
    description: 'Ultra-fast multimodal reasoning with advanced vision capabilities and native audio processing.',
    tags: ['Multimodal', 'Vision', 'Text'],
    price: '$5.00/1M tokens',
    badges: ['hot'],
    stars: 4.9
  },
  {
    id: 'claude-3-5',
    name: 'Claude 3.5 Sonnet',
    org: 'Anthropic',
    description: 'Industry-leading intelligence with profound contextual understanding and code generation.',
    tags: ['Text', 'Code', 'Speed'],
    price: '$3.00/1M tokens',
    badges: ['new'],
    stars: 4.9
  },
  {
    id: 'llama-3-70b',
    name: 'Llama 3 (70B)',
    org: 'Meta',
    description: 'The most capable open weight model for extensive text generation and analysis.',
    tags: ['Open Source', 'Text'],
    price: '$0.70/1M tokens',
    badges: ['open'],
    stars: 4.8
  }
];

/**
 * DiscoveryAgent - Discovers and filters AI models with explainable reasoning.
 *
 * This agent uses a skills-based architecture to perform discovery operations.
 * Each skill execution adds a reasoning step to the explanation chain.
 */
export class DiscoveryAgent {
  readonly id: string;
  readonly name = 'Discovery Agent';
  readonly type = 'discovery';
  readonly version = '1.0.0';

  private skillRegistry: SkillRegistry;
  private models: AIModel[];

  constructor() {
    this.id = uuidv4();
    this.skillRegistry = createDefaultSkillRegistry();
    this.models = mockModels;
  }

  /**
   * Discovers models based on search parameters.
   * Returns results with full explanation of the reasoning process.
   */
  async discoverModelsWithExplanation(params: DiscoveryParams): Promise<AgentResult<AIModel[]>> {
    const reasoning: AgentReasoningStep[] = [];
    let models = [...this.models];

    // Step 1: Parse input parameters
    reasoning.push({
      step: 'parse_input',
      description: `Received discovery request with parameters: query="${params.query || 'none'}", category="${params.category || 'none'}"`,
      input: { params },
      output: { modelCount: models.length }
    });

    // Step 2: Apply filtering using skill
    const filterSkill = this.skillRegistry.get('filter-by-capability') as FilterByCapabilitySkill;
    if (filterSkill) {
      const filterResult = await filterSkill.execute({
        models: models.map(this.toModelData),
        query: params.query,
        capabilities: params.category ? [params.category] : params.capabilities
      });

      reasoning.push(filterResult.reasoningStep);
      models = filterResult.data.models.map(this.fromModelData);
    }

    // Step 3: Rank results
    const rankSkill = this.skillRegistry.get('rank-by-relevance') as RankByRelevanceSkill;
    if (rankSkill) {
      const rankResult = await rankSkill.execute({
        models: models.map(this.toModelData),
        query: params.query
      });

      reasoning.push(rankResult.reasoningStep);
      models = rankResult.data.models.map(this.fromModelData);
    }

    // Step 4: Apply limit
    if (params.limit && models.length > params.limit) {
      const originalCount = models.length;
      models = models.slice(0, params.limit);
      reasoning.push({
        step: 'apply_limit',
        description: `Limited results from ${originalCount} to ${params.limit} models`,
        input: { limit: params.limit },
        output: { returnedModels: models.length }
      });
    }

    // Step 5: Calculate confidence
    const confidence = this.calculateConfidence(params, models.length);

    // Step 6: Generate explanation
    reasoning.push({
      step: 'generate_explanation',
      description: `Discovery complete. Found ${models.length} matching models with ${Math.round(confidence * 100)}% confidence.`,
      output: {
        resultCount: models.length,
        confidence
      }
    });

    const explanation: AgentExplanation = {
      reasoning,
      confidence,
      sources: ['internal_model_database'],
      generatedAt: new Date().toISOString()
    };

    return {
      data: models,
      explanation,
      agent: {
        type: this.type,
        version: this.version
      }
    };
  }

  /**
   * Legacy method for backwards compatibility.
   * Discovers models without explanation.
   */
  discoverModels(query?: string, category?: string): AIModel[] {
    let results = [...this.models];

    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(m =>
        m.name.toLowerCase().includes(lowerQuery) ||
        m.description.toLowerCase().includes(lowerQuery)
      );
    }

    if (category) {
      results = results.filter(m =>
        m.tags.some(t => t.toLowerCase() === category.toLowerCase())
      );
    }

    return results;
  }

  /**
   * Get a single model by ID.
   */
  getModelById(id: string): AIModel | null {
    return this.models.find(m => m.id === id) || null;
  }

  /**
   * Calculate confidence score based on query specificity and result count.
   */
  private calculateConfidence(params: DiscoveryParams, resultCount: number): number {
    let confidence = 0.5; // Base confidence

    // More specific queries = higher confidence
    if (params.query) confidence += 0.2;
    if (params.category) confidence += 0.1;
    if (params.capabilities && params.capabilities.length > 0) confidence += 0.1;

    // More results = higher confidence (more matches found)
    if (resultCount > 0) confidence += 0.1;
    if (resultCount >= 2) confidence += 0.05;

    // Cap at 0.95 (never 100% confident with mock data)
    return Math.min(confidence, 0.95);
  }

  /**
   * Convert AIModel to ModelData for skill processing.
   */
  private toModelData = (model: AIModel): ModelData => ({
    id: model.id,
    name: model.name,
    tags: model.tags,
    description: model.description
  });

  /**
   * Convert ModelData back to AIModel.
   */
  private fromModelData = (data: ModelData): AIModel => {
    const original = this.models.find(m => m.id === data.id);
    if (!original) {
      // Fallback for unknown models
      return {
        id: data.id,
        name: data.name,
        org: 'Unknown',
        description: data.description,
        tags: data.tags,
        price: 'N/A',
        badges: [],
        stars: 0
      };
    }
    return original;
  };
}
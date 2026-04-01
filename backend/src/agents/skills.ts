/**
 * Skills system for agents.
 * Skills are modular capabilities that agents can use to perform specific tasks.
 */

import { AgentReasoningStep } from './types.js';

/**
 * Base interface for agent skills.
 * Skills are reusable capabilities that can be composed into agent workflows.
 */
export interface AgentSkill<TInput = unknown, TOutput = unknown> {
  /** Unique identifier for this skill */
  id: string;
  /** Human-readable name */
  name: string;
  /** Description of what this skill does */
  description: string;
  /** Execute the skill */
  execute: (input: TInput) => Promise<SkillResult<TOutput>>;
}

/**
 * Result from executing a skill.
 */
export interface SkillResult<T> {
  /** The output data */
  data: T;
  /** Reasoning step to add to the explanation */
  reasoningStep: AgentReasoningStep;
  /** Whether the skill execution was successful */
  success: boolean;
  /** Optional error message */
  error?: string;
}

/**
 * Skill to filter models by capability tags.
 */
export interface FilterInput {
  models: ModelData[];
  capabilities?: string[];
  query?: string;
}

export interface ModelData {
  id: string;
  name: string;
  tags: string[];
  description: string;
}

export interface FilterOutput {
  models: ModelData[];
  appliedFilters: string[];
}

/**
 * FilterByCapabilitySkill - Filters models based on capability tags.
 */
export class FilterByCapabilitySkill implements AgentSkill<FilterInput, FilterOutput> {
  id = 'filter-by-capability';
  name = 'Filter by Capability';
  description = 'Filters AI models based on capability tags like vision, code, text';

  async execute(input: FilterInput): Promise<SkillResult<FilterOutput>> {
    const { models, capabilities, query } = input;
    const appliedFilters: string[] = [];
    let results = [...models];

    // Apply capability filter
    if (capabilities && capabilities.length > 0) {
      results = results.filter(m =>
        capabilities.some(cap =>
          m.tags.some(t => t.toLowerCase() === cap.toLowerCase())
        )
      );
      appliedFilters.push(`Capabilities: ${capabilities.join(', ')}`);
    }

    // Apply query filter
    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(m =>
        m.name.toLowerCase().includes(lowerQuery) ||
        m.description.toLowerCase().includes(lowerQuery)
      );
      appliedFilters.push(`Search query: "${query}"`);
    }

    return {
      data: {
        models: results,
        appliedFilters
      },
      reasoningStep: {
        step: 'filter_models',
        description: `Filtered ${models.length} models to ${results.length} results`,
        input: { totalModels: models.length, capabilities, query },
        output: { matchedModels: results.length, appliedFilters }
      },
      success: true
    };
  }
}

/**
 * Skill to rank models by relevance.
 */
export interface RankInput {
  models: ModelData[];
  query?: string;
}

export interface RankOutput {
  models: ModelData[];
  scores: Map<string, number>;
}

/**
 * RankByRelevanceSkill - Ranks models by relevance to the query.
 */
export class RankByRelevanceSkill implements AgentSkill<RankInput, RankOutput> {
  id = 'rank-by-relevance';
  name = 'Rank by Relevance';
  description = 'Ranks AI models by relevance to the user query';

  async execute(input: RankInput): Promise<SkillResult<RankOutput>> {
    const { models, query } = input;
    const scores = new Map<string, number>();

    if (!query) {
      // No query, equal relevance
      models.forEach(m => scores.set(m.id, 1.0));
      return {
        data: { models, scores },
        reasoningStep: {
          step: 'rank_models',
          description: 'No query provided, using default ranking',
          output: { ranked: models.length }
        },
        success: true
      };
    }

    const lowerQuery = query.toLowerCase();
    const queryTerms = lowerQuery.split(/\s+/);

    // Score each model
    const scoredModels = models.map(model => {
      let score = 0;
      const nameLower = model.name.toLowerCase();
      const descLower = model.description.toLowerCase();

      // Exact name match
      if (nameLower.includes(lowerQuery)) score += 0.5;

      // Description match
      if (descLower.includes(lowerQuery)) score += 0.2;

      // Tag matches
      const tagMatches = model.tags.filter(t =>
        queryTerms.some(term => t.toLowerCase().includes(term))
      );
      score += tagMatches.length * 0.1;

      // Cap at 1.0
      score = Math.min(score, 1.0);
      scores.set(model.id, score);

      return { model, score };
    });

    // Sort by score descending
    scoredModels.sort((a, b) => b.score - a.score);

    return {
      data: {
        models: scoredModels.map(sm => sm.model),
        scores
      },
      reasoningStep: {
        step: 'rank_models',
        description: `Ranked ${models.length} models by relevance to "${query}"`,
        input: { query },
        output: {
          topScore: scoredModels[0]?.score || 0,
          avgScore: scoredModels.reduce((sum, sm) => sum + sm.score, 0) / models.length
        }
      },
      success: true
    };
  }
}

/**
 * Skill to generate match explanations.
 */
export interface ExplainMatchInput {
  model: ModelData;
  query?: string;
  capabilities?: string[];
}

export interface ExplainMatchOutput {
  modelId: string;
  reasons: string[];
  relevanceScore: number;
}

/**
 * ExplainMatchSkill - Explains why a model matches the criteria.
 */
export class ExplainMatchSkill implements AgentSkill<ExplainMatchInput, ExplainMatchOutput> {
  id = 'explain-match';
  name = 'Explain Match';
  description = 'Generates an explanation for why a model matches the search criteria';

  async execute(input: ExplainMatchInput): Promise<SkillResult<ExplainMatchOutput>> {
    const { model, query, capabilities } = input;
    const reasons: string[] = [];

    // Check query match
    if (query) {
      const lowerQuery = query.toLowerCase();
      if (model.name.toLowerCase().includes(lowerQuery)) {
        reasons.push(`Name contains "${query}"`);
      }
      if (model.description.toLowerCase().includes(lowerQuery)) {
        reasons.push(`Description mentions "${query}"`);
      }
    }

    // Check capability matches
    if (capabilities) {
      const matchedCaps = capabilities.filter(cap =>
        model.tags.some(t => t.toLowerCase() === cap.toLowerCase())
      );
      if (matchedCaps.length > 0) {
        reasons.push(`Has capabilities: ${matchedCaps.join(', ')}`);
      }
    }

    // Calculate relevance score
    const relevanceScore = reasons.length > 0 ? 0.5 + (reasons.length * 0.15) : 0.3;

    return {
      data: {
        modelId: model.id,
        reasons,
        relevanceScore: Math.min(relevanceScore, 1.0)
      },
      reasoningStep: {
        step: 'explain_match',
        description: `Generated ${reasons.length} reasons for matching model "${model.name}"`,
        input: { modelId: model.id, query, capabilities },
        output: { reasons, relevanceScore }
      },
      success: true
    };
  }
}

/**
 * Registry of available skills for the DiscoveryAgent.
 */
export class SkillRegistry {
  private skills: Map<string, AgentSkill<any, any>> = new Map();

  register(skill: AgentSkill<any, any>): void {
    this.skills.set(skill.id, skill);
  }

  get(id: string): AgentSkill<any, any> | undefined {
    return this.skills.get(id);
  }

  getAll(): AgentSkill[] {
    return Array.from(this.skills.values());
  }
}

/**
 * Default skill registry with built-in skills.
 */
export function createDefaultSkillRegistry(): SkillRegistry {
  const registry = new SkillRegistry();
  registry.register(new FilterByCapabilitySkill());
  registry.register(new RankByRelevanceSkill());
  registry.register(new ExplainMatchSkill());
  return registry;
}
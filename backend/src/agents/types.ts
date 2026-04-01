/**
 * Core agent interfaces for the agentic workflow system.
 * Designed for future LLM integration but works with mock implementations.
 */

/**
 * A single step in the agent's reasoning chain.
 * Each step represents a discrete action the agent took.
 */
export interface AgentReasoningStep {
  /** Short name for the step (e.g., "parse_query", "apply_filter") */
  step: string;
  /** Human-readable description of what happened */
  description: string;
  /** Optional input parameters for this step */
  input?: Record<string, unknown>;
  /** Optional output from this step */
  output?: Record<string, unknown>;
}

/**
 * Explanation metadata attached to agent results.
 * Provides transparency into how the agent reached its conclusion.
 */
export interface AgentExplanation {
  /** Ordered list of reasoning steps */
  reasoning: AgentReasoningStep[];
  /** Confidence score from 0-1 (e.g., 0.85 = 85% confident) */
  confidence: number;
  /** Optional sources cited (e.g., documentation URLs) */
  sources?: string[];
  /** Timestamp when explanation was generated */
  generatedAt: string;
}

/**
 * Standard result wrapper for all agent operations.
 * Includes both the data and explanation of how it was derived.
 */
export interface AgentResult<T> {
  /** The actual result data */
  data: T;
  /** Explanation of how the result was derived */
  explanation: AgentExplanation;
  /** Agent metadata */
  agent: {
    type: string;
    version: string;
  };
}

/**
 * Base interface for all agents.
 * Agents are autonomous entities that can perform tasks and explain their reasoning.
 */
export interface BaseAgent {
  /** Unique identifier for this agent instance */
  id: string;
  /** Human-readable name */
  name: string;
  /** Agent type identifier */
  type: string;
  /** Execute the agent's primary task */
  execute(params: unknown): Promise<AgentResult<unknown>>;
}
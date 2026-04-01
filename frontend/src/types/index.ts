// User / Auth Interfaces
export interface User {
  id: string;
  name?: string;
  email: string;
  trialCredits: number;
}

// Model / Marketplace Interfaces
export interface AIModel {
  _id: string;
  id: string; 
  name: string;
  provider: string;
  description: string;
  category: string;
  parameters: string;
  contextWindow: number;
  inputCostPer1M: number;
  outputCostPer1M: number;
  tags: string[];
  capabilities: {
    vision: boolean;
    audio: boolean;
    tools: boolean;
  };
}

// Chat / Conversation Interfaces
export interface Message {
  role: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export interface Conversation {
  _id: string;
  userId: string;
  modelId: string;
  modelName: string;
  title: string;
  messages: Message[];
  updatedAt: string;
  createdAt: string;
}

// Agent Builder Interfaces
export interface Agent {
  _id: string;
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
  tools: string[];
  modelId: string;
}

// Research Feed Interfaces
export interface ResearchItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  date: string;
  source: string;
  tags: string[];
}

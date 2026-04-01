export interface Model {
  id: string;
  name: string;
  org: string;
  desc: string;
  icon: string;
  bg: string;
  tags: string[];
  price: string;
  rating: number;
  reviews: number;
  badge?: string;
  badgeClass?: string;
  lab: string;
  guide?: string[];
  pricingTiers?: { tier: string; amt: string; feats: string[] }[];
  promptTemplate?: string;
  agentSteps?: { title: string; desc: string }[];
  userReviews?: { name: string; role: string; text: string }[];
}

export const AI_LABS = [
  { id: 'all', name: 'All Labs', icon: '🌐' },
  { id: 'openai', name: 'OpenAI', icon: '🧠' },
  { id: 'anthropic', name: 'Anthropic', icon: '⚡' },
  { id: 'google', name: 'Google DeepMind', icon: '🔬' },
  { id: 'meta', name: 'Meta', icon: '🦙' },
  { id: 'mistral', name: 'Mistral', icon: '🌀' },
  { id: 'xai', name: 'xAI', icon: '𝕏' },
  { id: 'deepseek', name: 'DeepSeek', icon: '💻' },
];

const DEFAULT_TIERS = [
  { tier: 'Free', amt: '$0', feats: ['Limited access', 'Std speed'] },
  { tier: 'Pro', amt: '$20/mo', feats: ['Unlimited access', 'Priority speed', 'Early features'] }
];

export const models: Model[] = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    org: 'OpenAI',
    desc: 'Flagship multimodal model, dynamic and fast for high-intelligence tasks.',
    icon: '🧠',
    bg: 'rgba(200,98,42,0.1)',
    tags: ['Multimodal', 'Balanced'],
    price: '$2.50 / $10.00',
    rating: 4.9,
    reviews: 12500,
    badge: 'Trending',
    badgeClass: 'badge-hot',
    lab: 'openai',
    guide: ['Vision analysis', 'Code generation', 'Complex reasoning'],
    pricingTiers: DEFAULT_TIERS,
    promptTemplate: "Act as an expert [Role]. Task: [Task]. Context: [Context]. Constraints: [Constraints].",
    agentSteps: [
      { title: 'Define Persona', desc: 'Set the system prompt to define model behavior.' },
      { title: 'Connect Tools', desc: 'Enable Web Search or Code Interpreter.' }
    ],
    userReviews: [{ name: 'Alex T.', role: 'Developer', text: 'Unmatched speed and logic reasoning.' }]
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    org: 'Anthropic',
    desc: 'Exceptional visual reasoning and coding capabilities. Best-in-class performance.',
    icon: '⚡',
    bg: 'rgba(30,77,168,0.1)',
    tags: ['Vision', 'Coding'],
    price: '$3.00 / $15.00',
    rating: 4.9,
    reviews: 8400,
    badge: 'New',
    badgeClass: 'badge-new',
    lab: 'anthropic',
    guide: ['Creative writing', 'Architecture maps', 'API integration'],
    pricingTiers: DEFAULT_TIERS,
    promptTemplate: "I want you to [Task] as if you were [Role]. Focus on [Focus Area].",
    agentSteps: [
      { title: 'Configure Vision', desc: 'Ensure image inputs are handled via the vision module.' },
      { title: 'Deploy API', desc: 'Integrate into your backend via the Anthropic SDK.' }
    ],
    userReviews: [{ name: 'Sarah K.', role: 'CTO', text: 'Stunningly concise code output.' }]
  },
  {
    id: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro',
    org: 'Google',
    desc: 'Massive 2M context window. Perfect for analyzing long documents and videos.',
    icon: '🔬',
    bg: 'rgba(10,94,73,0.1)',
    tags: ['Long Context', 'Research'],
    price: '$3.50 / $10.50',
    rating: 4.8,
    reviews: 6200,
    lab: 'google',
    guide: ['Massive data ingestion', 'Video analysis', 'Long-form research'],
    pricingTiers: [{ tier: 'Standard', amt: 'Free*', feats: ['2M context', 'Limited rate'] }],
    promptTemplate: "Analyze the attached context and [Task]. Reference specific parts of the text.",
    agentSteps: [
      { title: 'Upload Dataset', desc: 'Ingest your documents into the Vertex AI search.' },
      { title: 'Monitor Tokens', desc: 'Track context usage in the Google Cloud Console.' }
    ],
    userReviews: [{ name: 'John D.', role: 'Lawyer', text: 'Processed 3,000 pages of legal docs in seconds.' }]
  },
  {
    id: 'llama-3-1-405b',
    name: 'Llama 3.1 (405B)',
    org: 'Meta',
    desc: 'The world\'s most capable open-source model. Equal to GPT-4o in benchmarks.',
    icon: '🦙',
    bg: 'rgba(122,122,122,0.1)',
    tags: ['Open Source', 'Logic'],
    price: 'Free / Local',
    rating: 4.8,
    reviews: 15000,
    badge: 'Open',
    badgeClass: 'badge-open',
    lab: 'meta',
    guide: ['Local deployment', 'Privacy-first tasks', 'Model fine-tuning'],
    pricingTiers: [{ tier: 'Open Source', amt: '$0', feats: ['Self-hosted', 'Full privacy'] }],
    promptTemplate: "Llama-3-1 Instruction: [Task]. Please provide a [Format] answer.",
    agentSteps: [
      { title: 'Download GGUF', desc: 'Get the weights from HuggingFace.' },
      { title: 'Run Ollama', desc: 'Run locally via `ollama run llama3.1:405b`.' }
    ],
    userReviews: [{ name: 'Kevin M.', role: 'Data Scientist', text: 'Unbelievable logic for an open model.' }]
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek-V3',
    org: 'DeepSeek',
    desc: 'Ultra-efficient MoE model. Extreme performance at a fraction of the cost.',
    icon: '💻',
    bg: 'rgba(30,120,200,0.1)',
    tags: ['Efficiency', 'Budget'],
    price: '$0.01 / $0.05',
    rating: 4.7,
    reviews: 3200,
    lab: 'deepseek',
    guide: ['Budget chat', 'Massive scaling', 'API integration'],
    pricingTiers: [{ tier: 'Pay-per-use', amt: '$0.01', feats: ['Cheapest in class', 'API only'] }],
    promptTemplate: "[System Message]: You are DeepSeek. Output [Task] in [Language].",
    agentSteps: [
      { title: 'Setup API Key', desc: 'Register on DeepSeek for endpoint access.' },
      { title: 'Deploy Scale', desc: 'Configure auto-scaling for high volume requests.' }
    ],
    userReviews: [{ name: 'Li W.', role: 'Developer', text: 'Cheapest way to run high-quality LLMs.' }]
  },
  {
    id: 'grok-2',
    name: 'Grok-2',
    org: 'xAI',
    desc: 'The smartest real-time AI with direct access to X data and uncensored logic.',
    icon: '🕳️',
    bg: 'rgba(0,0,0,0.1)',
    tags: ['Real-time', 'Uncensored'],
    price: '$0.20 / $0.50',
    rating: 4.7,
    reviews: 2100,
    lab: 'xai',
    guide: ['News monitoring', 'Market trends', 'Social analysis'],
    pricingTiers: [{ tier: 'X Premium+', amt: '$16/mo', feats: ['Included with X subscription'] }],
    promptTemplate: "Analyze the current trends on X and [Task].",
    agentSteps: [
      { title: 'Enable Live Data', desc: 'Toggle the real-time search engine.' },
      { title: 'Set Persona', desc: 'Select between Fun/Rebellious or Normal mode.' }
    ],
    userReviews: [{ name: 'Elon M.', role: 'Visionary', text: 'The only AI with real-time world knowledge.' }]
  }
];

export const landingStats = [
  { val: '525+', label: 'AI Models' },
  { val: '82K', label: 'Builders' },
  { val: '28', label: 'AI Labs' },
  { val: '4.8⭐', label: 'Avg Rating' }
];

export const comparisonTableData = [
  { icon: '🧠', name: 'GPT-4o', org: 'OpenAI', ctx: '128k', input: '$2.50', output: '$10.00', mm: '✅', speed: '🟢 Fast' },
  { icon: '⚡', name: 'Claude 3.5 Sonnet', org: 'Anthropic', ctx: '200k', input: '$3.00', output: '$15.00', mm: '✅', speed: '🟢 Fast' },
  { icon: '🔬', name: 'Gemini 1.5 Pro', org: 'Google', ctx: '2M', input: '$3.50', output: '$10.50', mm: '✅', speed: '🟠 Moderate' },
  { icon: '𝕏', name: 'Grok-2', org: 'xAI', ctx: '128k', input: '$0.20', output: '$0.50', mm: '✅', speed: '🟢 Fast' },
  { icon: '💻', name: 'DeepSeek-V3', org: 'DeepSeek', ctx: '128k', input: '$0.01', output: '$0.05', mm: '✅', speed: '🟢 Fast' }
];

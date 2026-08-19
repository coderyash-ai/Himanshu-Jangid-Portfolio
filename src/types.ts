export interface Project {
  id: string;
  title: string;
  codename: string;
  tagline: string;
  description: string;
  category: 'agent' | 'vision' | 'rag' | 'automation' | 'tools';
  githubUrl: string;
  demoUrl?: string;
  stars?: number;
  forks?: number;
  featured: boolean;
  metrics: {
    label: string;
    value: string;
    unit?: string;
  }[];
  techStack: string[];
  architectureSummary: string;
  apiEndpoint: string;
  samplePayload: Record<string, unknown>;
  simulatedResponse: Record<string, unknown>;
}

export interface WorkflowNode {
  id: string;
  label: string;
  type: 'trigger' | 'processor' | 'model' | 'guardrail' | 'action';
  icon: string;
  subtitle: string;
  status: 'idle' | 'active' | 'executing' | 'completed' | 'error';
  latencyMs: number;
  config: Record<string, string>;
  inputSample: string;
  outputSample: string;
}

export interface SkillGauge {
  id: string;
  name: string;
  category: 'ai' | 'ml' | 'automation' | 'infrastructure';
  gaugeType: 'dial' | 'pressure' | 'frequency';
  level: number; // 0 - 100
  metricLabel: string;
  metricValue: string;
  subtext: string;
  tools: string[];
}

export interface TimelineMilestone {
  year: string;
  role: string;
  organization: string;
  focus: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  text: string;
  timestamp: string;
  isError?: boolean;
}

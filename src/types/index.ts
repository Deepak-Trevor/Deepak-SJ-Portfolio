export interface ProjectMockScreen {
  brand: string;
  tabs: string[];
  subtitle: string;
  headlineMain: string;
  headlineHighlight: string;
  type: 'expenses' | 'kitchen' | 'ai-research';
  cardTitle: string;
  metrics?: {
    primaryValue?: string;
    items?: Array<{ label: string; width: string }>;
  };
  kitchenMetrics?: {
    activeOrders: number;
    readyOrders: number;
    queue: string[];
  };
  ragPipeline?: {
    userPrompt: string;
    aiResponse: string;
    pipelineStages: string[];
  };
}

export interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  stageLabel: string;
  stageNote: string;
  laptopGlow: string;
  mockScreen?: ProjectMockScreen;
  repoUrl?: string;
  demoUrl?: string;
  verificationNote?: string;
}

export interface PersonalInfo {
  name: string;
  role?: string;
  tagline?: string;
  bio: string;
  aboutDetails: string;
  aboutNote: string;
  portraitSrc: string;
  email: string;
  linkedin: string;
  github?: string;
  year: string;
}

export interface ToolkitCard {
  number: string;
  category: string;
  title: string[];
  description: string;
}

export interface CourseItem {
  id: string;
  provider: string;
  title: string;
  details: string;
  credentialUrl?: string;
}

export interface CodingProfile {
  id: string;
  platform: string;
  handle: string;
  url?: string;
  summary: string;
}

import type { Theme } from '../core/types.js';

export type StoryCategory = 'atoms' | 'molecules' | 'templates' | 'pages' | 'themes';

export interface StoryAction {
  name: string;
  args?: Record<string, unknown>;
}

export interface StoryKey {
  name?: string;
  sequence: string;
  ctrl?: boolean;
  shift?: boolean;
}

export interface StoryContext {
  theme: Theme;
  state: Record<string, unknown>;
  setState: (patch: Record<string, unknown>) => void;
  action: (name: string, args?: Record<string, unknown>) => void;
  actions: readonly StoryAction[];
}

export interface Story {
  id: string;
  name: string;
  category: StoryCategory;
  description: string;
  /** Usage snippet shown under the preview */
  code: string;
  render: (ctx: StoryContext) => string;
  interactive?: boolean;
  initialState?: Record<string, unknown>;
  onKey?: (key: StoryKey, ctx: StoryContext) => void;
}

export interface StyleguideFrameOptions {
  category: StoryCategory;
  storyIndex: number;
  stories: Story[];
  theme: Theme;
  width: number;
  interactMode: boolean;
  storyState: Record<string, unknown>;
  actions: StoryAction[];
  showCode?: boolean;
  showActions?: boolean;
  version?: string;
}

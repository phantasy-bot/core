/**
 * Phantasy Core - Base Plugin Class
 * 
 * Base class that all Phantasy plugins extend.
 */

import type { TypedPluginConfig, ToolParameters, JSONSchema, ToolSample, LifecycleHook } from "../types/plugin-types";

export interface PluginContext {
  agentId: string;
  userId: string;
  message: string;
  messages?: Array<{ role: string; content: string }>;
  roomId?: string;
  platform?: string;
  metadata?: Record<string, unknown>;
  conversationId?: unknown;
  env?: unknown;
  agentConfig?: unknown;
}

export interface PluginResponse {
  shouldContinue?: boolean;
  modifiedMessage?: string;
  additionalMetadata?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  emotion?: string;
  animation?: string;
  webhookData?: Record<string, unknown>;
  tools?: PluginTool[];
  status?: "success" | "error" | "warning" | "info";
  statusMessage?: string;
  response?: unknown;
  error?: string;
}

export interface PluginTool {
  name: string;
  description: string;
  parameters?: ToolParameters;
  inputSchema?: JSONSchema;
  sample?: ToolSample | ToolSample[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handler: (params: any) => Promise<any>;
}

export interface WebhookData {
  type: string;
  payload: Record<string, unknown>;
  timestamp: number;
}

export interface PluginConfig extends TypedPluginConfig {}

export interface PluginManifest {
  name: string;
  version: string;
  description: string;
  displayName?: string;
  author?: string;
  homepage?: string;
  repository?: string;
  license?: string;
  icon?: string;
  banner?: string;
  category?: string;
  tags?: string[];
  dependencies?: string[];
  permissions?: string[];
  configSchema?: JSONSchema;
  isPlatform?: boolean;
  platformFeatures?: {
    messaging?: boolean;
    streaming?: boolean;
    autonomous?: boolean;
  };
}

export interface DashboardWidget {
  id: string;
  title: string;
  icon?: string;
  dataPath?: string;
}

export interface PlatformCapability {
  isPlatform?: boolean;
  platformFeatures?: {
    messaging?: boolean;
    streaming?: boolean;
    autonomous?: boolean;
  };
}

export abstract class BasePlugin {
  abstract readonly name: string;
  abstract readonly version: string;
  description?: string;
  
  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: this.description || this.constructor.name,
    };
  }
  
  getTools(): PluginTool[] {
    return [];
  }
  
  getDashboardWidgets(): DashboardWidget[] {
    return [];
  }
  
  async initialize(): Promise<void> {}
  async shutdown(): Promise<void> {}
  
  async onInit?(_agentConfig: unknown, _config?: PluginConfig): Promise<void> {}
  async onStart?(): Promise<void> {}
  async onStop?(): Promise<void> {}
  
  async beforeChat?(context: PluginContext): Promise<PluginResponse> {
    return { shouldContinue: true };
  }
  
  async afterChat?(context: PluginContext, response: PluginResponse): Promise<PluginResponse> {
    return response;
  }
}

export type { ToolParameters, JSONSchema, ToolSample, TypedPluginConfig, LifecycleHook };

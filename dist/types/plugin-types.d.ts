/**
 * Phantasy Core - Plugin Types
 *
 * Core types for the Phantasy plugin system.
 */
export type ToolParameter = string | number | boolean | null | ToolParameter[] | {
    [key: string]: ToolParameter;
};
export type ToolParameters = Record<string, ToolParameter>;
export type ToolHandler<TParams = ToolParameters, TResult = unknown> = (params: TParams) => Promise<TResult>;
export type PluginResponseData = string | number | boolean | null | PluginResponseData[] | {
    [key: string]: PluginResponseData;
};
export interface ToolSample {
    description: string;
    parameters: ToolParameters;
    expectedResult?: unknown;
}
export type ConfigValue = string | number | boolean | null | ConfigValue[] | {
    [key: string]: ConfigValue;
};
export interface TypedPluginConfig {
    enabled?: boolean;
    [key: string]: ConfigValue | undefined;
}
export type LifecycleHook<TConfig = TypedPluginConfig> = (agentConfig: unknown, config?: TConfig) => Promise<void> | void;
export type JSONSchema = Record<string, unknown>;
export interface ConfigSchema extends JSONSchema {
}
export interface TypedPluginTool<TParams = ToolParameters, TResult = unknown> {
    name: string;
    description: string;
    parameters?: ToolParameters;
    inputSchema?: JSONSchema;
    sample?: ToolSample | ToolSample[];
    handler: ToolHandler<TParams, TResult>;
}
//# sourceMappingURL=plugin-types.d.ts.map
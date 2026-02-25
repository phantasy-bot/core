/**
 * Phantasy Core - Base Plugin Class
 *
 * Base class that all Phantasy plugins extend.
 */
export class BasePlugin {
    description;
    getManifest() {
        return {
            name: this.name,
            version: this.version,
            description: this.description || this.constructor.name,
        };
    }
    getTools() {
        return [];
    }
    getDashboardWidgets() {
        return [];
    }
    async initialize() { }
    async shutdown() { }
    async onInit(_agentConfig, _config) { }
    async onStart() { }
    async onStop() { }
    async beforeChat(context) {
        return { shouldContinue: true };
    }
    async afterChat(context, response) {
        return response;
    }
}

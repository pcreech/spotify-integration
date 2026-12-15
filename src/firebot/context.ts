import type {
  FirebotPluginApi,
  PluginLoggerApi,
} from "@crowbartools/firebot-types";

const fallbackLogger: PluginLoggerApi = {
  debug: (...args) => console.debug(...args),
  info: (...args) => console.info(...args),
  warn: (...args) => console.warn(...args),
  error: (...args) => console.error(...args),
};

export let logger: PluginLoggerApi = fallbackLogger;
let firebotApi: FirebotPluginApi | undefined;

export const eventManager = {
  triggerEvent: (
    sourceId: string,
    eventId: string,
    meta: Record<string, unknown>,
    _isManual = false
  ) => firebotApi?.events.trigger(sourceId, eventId, meta),
};

export function initFirebotContext(api: FirebotPluginApi) {
  firebotApi = api;
  logger = api.logger;
}

export function chatFeedAlert(message: string) {
  logger.warn(message);
}

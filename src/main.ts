import firebot, { Plugin } from "@crowbartools/firebot-types";
import type { EffectType } from "@crowbartools/firebot-types";
import * as packageJson from "../package.json";
import { legacyNamespace, namespace } from "./shared/constants";
import { initFirebotContext, logger } from "@/firebot/context";
import {
  generateSpotifyDefinition,
  generateSpotifyIntegration,
} from "@/spotifyIntegration";
import { AllSpotifyEffects } from "./firebot/effects";
import { SpotifyEventSource } from "./firebot/events/spotifyEventSource";
import { AllSpotifyReplaceVariables } from "./firebot/variables";
import { AllSpotifyWebhooks } from "./firebot/webhooks";
import { SpotifyService } from "./utils/spotify/index";
import { integration } from "./spotifyIntegration";

export const version = packageJson.version;
export const name = packageJson.displayName;
export const description = packageJson.description;
export const author = packageJson.author;

export { namespace };

export let spotify: SpotifyService;

type Params = {
  spotifyClientId: string;
  spotifyClientSecret: string;
  spotifyCallbackHostname: string;
};

const legacyEffects = AllSpotifyEffects.map((effect) => ({
  ...effect,
  definition: {
    ...effect.definition,
    id: `${legacyNamespace}:${effect.definition.id}`,
  },
})) as EffectType<any, any>[];

const plugin: Plugin<Params> = {
  manifest: {
    name,
    description,
    author,
    version,
    repo: "https://github.com/pcreech/spotify-integration",
    minimumFirebotVersion: { major: 5, minor: 67, patch: 0 },
    icon: {
      type: "font-awesome",
      name: "fa-spotify",
      color: "#1ed760",
    },
  },
  parametersSchema: [
    {
      name: "spotifyClientId",
      type: "string",
      title: "Spotify Client ID",
      default: "",
      description:
        "Client ID from an application registered at developer.spotify.com",
      validation: { required: true },
    },
    {
      name: "spotifyClientSecret",
      type: "password",
      title: "Spotify Client Secret",
      default: "",
      description:
        "Client Secret from an application registered at developer.spotify.com",
      validation: { required: true },
    },
    {
      name: "spotifyCallbackHostname",
      type: "string",
      title: "Spotify Callback Hostname",
      default: "127.0.0.1",
      description: "Callback hostname for the Spotify API.",
      validation: { required: true },
    },
  ],
  registers: {
    effects: legacyEffects,
    eventSources: [SpotifyEventSource],
    variables: AllSpotifyReplaceVariables,
    integrations: [
      ({ parameters }) => {
        const pluginParameters = parameters as Params;
        return generateSpotifyIntegration(
          {
            id: pluginParameters.spotifyClientId,
            secret: pluginParameters.spotifyClientSecret,
          },
          pluginParameters.spotifyCallbackHostname
        );
      },
    ],
    httpRoutes: () => ({
      prefix: legacyNamespace,
      routes: AllSpotifyWebhooks.map(([path, method, handler]) => ({
        path,
        method,
        handler,
      })),
    }),
  },
  onLoad: async ({ parameters }) => {
    initFirebotContext(firebot);

    if (
      !parameters.spotifyClientId ||
      !parameters.spotifyClientSecret ||
      !parameters.spotifyCallbackHostname
    ) {
      logger.error("Spotify Integration is missing required configuration.");
      return;
    }

    spotify = new SpotifyService();
    await spotify.init();

    logger.info("Spotify Integration loaded.");
  },
  onUnload: () => {
    integration?.removeAllListeners();
  },
};

/**
 * Firebot 5.67 calls this legacy method while migrating startup-script
 * webhook records. It is deliberately limited to the compatibility surface;
 * the actual exported plugin manifest remains this fork's identity.
 */
const pluginWithLegacyMigrationManifest = Object.assign(plugin, {
  getScriptManifest: async () => ({
    name: "Spotify (by Oceanity)",
    description:
      "Legacy compatibility manifest for migrating Oceanity's Spotify startup script",
    author: "Oceanity",
    version: "0.7.9",
    firebotVersion: "5" as const,
  }),
});

export default pluginWithLegacyMigrationManifest;

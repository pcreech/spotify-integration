import { legacyNamespace } from "@/shared/constants";
import ResponseError from "@models/responseError";
import type {
  IntegrationController,
  IntegrationDefinition,
} from "@crowbartools/firebot-types";
import { logger } from "@/firebot/context";
import { now } from "@utils/time";
import { EventEmitter } from "events";

const spotifyScopes = [
  "app-remote-control",
  "streaming",
  "user-modify-playback-state",
  "user-read-currently-playing",
  "user-read-email",
  "user-read-playback-position",
  "user-read-playback-state",
  "user-read-private",
  "user-read-recently-played",
];

export class SpotifyIntegration
  extends EventEmitter
  implements IntegrationController
{
  connected = false;
  expiresAt: number | null = null;
  auth: AuthDefinition | null = null;

  constructor(private readonly client: ClientCredentials) {
    super();
  }

  async init(linked: boolean, integrationData: { oauth?: unknown }) {
    this.connected = linked;
    this.auth = (integrationData.oauth as AuthDefinition | undefined) ?? null;
  }

  async refreshToken(): Promise<AuthDefinition | null> {
    try {
      if (!this.auth?.refresh_token) {
        throw new Error("No Spotify refresh token");
      }

      const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Basic ${btoa(`${this.client.id}:${this.client.secret}`)}`,
        },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          refresh_token: this.auth.refresh_token,
        }),
      });

      if (!response.ok) {
        throw new ResponseError("Could not refresh Spotify token", response);
      }

      const data = (await response.json()) as AuthDefinition;
      data.refresh_token = this.auth.refresh_token;
      this.expiresAt = now() + data.expires_in * 1000;
      this.auth = data;

      logger.info(
        `New Spotify token expires at ${new Date(
          this.expiresAt
        ).toUTCString()}`
      );

      return data;
    } catch (error) {
      logger.error("Error refreshing Spotify token", error);
      return null;
    }
  }
}

export const generateSpotifyDefinition = (
  client: ClientCredentials,
  redirectUriHost = "127.0.0.1"
): IntegrationDefinition => ({
  id: legacyNamespace,
  name: "Spotify",
  description:
    "Integrations with Spotify that can show now playing information and control your Spotify devices.",
  connectionToggle: false,
  linkType: "auth",
  settingCategories: {},
  authProviderDetails: {
    id: legacyNamespace,
    name: "Spotify",
    redirectUriHost,
    client,
    auth: {
      tokenHost: "https://accounts.spotify.com",
      tokenPath: "/api/token",
      authorizePath: "/authorize",
    },
    autoRefreshToken: true,
    scopes: spotifyScopes.join(" "),
  },
});

export let integration: SpotifyIntegration;

export function generateSpotifyIntegration(
  client: ClientCredentials,
  redirectUriHost: string
) {
  integration = new SpotifyIntegration(client);
  return {
    definition: generateSpotifyDefinition(client, redirectUriHost),
    integration,
  };
}

import { spotify } from "@/main";
import { ReplaceVariable } from "@crowbartools/firebot-types";

export const SpotifyPlaylistOwnerUrlVariable: ReplaceVariable = {
  definition: {
    handle: "spotifyPlaylistOwnerUrl",
    description:
      "(Deprecated; use $spotifyPlaylist[ownerUrl]) Gets the Spotify Profile URL to the Owner of the currently playing Spotify Playlist",
    usage: "spotifyPlaylistOwnerUrl",
    possibleDataOutput: ["text"],
  },
  evaluator: async () => spotify.player.playlist.ownerUrl,
};

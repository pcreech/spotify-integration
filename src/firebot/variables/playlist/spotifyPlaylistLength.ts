import { spotify } from "@/main";
import { ReplaceVariable } from "@crowbartools/firebot-types";

export const SpotifyPlaylistLengthVariable: ReplaceVariable = {
  definition: {
    handle: "spotifyPlaylistLength",
    description:
      "(Deprecated; use $spotifyPlaylist[length]) Gets the Length of the currently playing Spotify Playlist",
    usage: "spotifyPlaylistLength",
    possibleDataOutput: ["number"],
  },
  evaluator: async () => spotify.player.playlist.length,
};

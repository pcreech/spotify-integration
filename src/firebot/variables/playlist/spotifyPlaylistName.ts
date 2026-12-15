import { spotify } from "@/main";
import { ReplaceVariable } from "@crowbartools/firebot-types";

export const SpotifyPlaylistNameVariable: ReplaceVariable = {
  definition: {
    handle: "spotifyPlaylistName",
    description:
      "(Deprecated; use $spotifyPlaylist[name]) Gets the Name of the currently playing Spotify Playlist",
    usage: "spotifyPlaylistName",
    possibleDataOutput: ["text"],
  },
  evaluator: async () => spotify.player.playlist.name,
};

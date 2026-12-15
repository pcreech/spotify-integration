import { spotify } from "@/main";
import { ReplaceVariable } from "@crowbartools/firebot-types";

export const SpotifyPlaylistDescriptionVariable: ReplaceVariable = {
  definition: {
    handle: "spotifyPlaylistDescription",
    description:
      "(Deprecated; use $spotifyPlaylist[description]) Gets the Description of the currently playing Spotify Playlist",
    usage: "spotifyPlaylistDescription",
    possibleDataOutput: ["text"],
  },
  evaluator: async () => spotify.player.playlist.description,
};

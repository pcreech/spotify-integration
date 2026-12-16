# Spotify Integration (unofficial) <sub style="color:gray">$PROJECT_VERSION</sub>

An independent, unofficial Firebot plugin for Spotify playback control,
queueing, events, variables, and lyrics forwarding.

> This project is a modified derivative of
> [Oceanity/firebot-spotify](https://github.com/Oceanity/firebot-spotify).
> It is maintained independently and is not endorsed by Oceanity, Firebot, or
> Spotify. Modified for the Firebot 5.67 plugin API on 2026-12-15.

## Requirements

- Firebot **5.67.0 or newer**
- A Spotify account; Spotify Premium is required for playback control
- A Spotify Developer application with your own client ID and secret

## Setup

1. Create an application at <https://developer.spotify.com/>.
2. Set its redirect URI to:
   `http://127.0.0.1:7472/api/v1/auth/callback`
3. Install `oceanitySpotifyIntegration.js` through Firebot's Plugin Manager, or copy
   the release artifact into the Firebot plugins directory.
4. Configure the Spotify client ID, client secret, and callback hostname in
   the plugin settings.
5. Open Firebot's Integrations settings and link Spotify.

The artifact intentionally retains the legacy filename and Firebot registration
IDs so existing Oceanity startup-script configurations can be migrated without
renaming effects, variables, events, or integration data. The plugin manifest,
source package, and repository identify this as an independent project.

## Features

### Effects

- Change playback state
- Change repeat mode
- Change volume
- Find and enqueue a track
- Seek to a position
- Skip track
- Cancel user queues

### Events

- Lyrics changed
- Playback state changed
- Playlist changed
- Tick
- Track changed
- Track auto-skipped
- Volume changed

### Replace variables

The plugin provides Spotify player, track, playlist, queue, and lyrics
variables, including raw Spotify response objects. See the source release
notes for the complete variable list.

### Lyrics

The optional `lyricsGrabber.user.js` Tampermonkey script forwards lyrics from
Spotify's lyrics page to Firebot. Install the fork's copy after upgrading;
Firebot's plugin API changes the route base from `/integrations` to `/plugins`.

## Development

```bash
npm ci
npm test
npm run build
```

This project is licensed under the GNU General Public License, version 3.
See [LICENSE](https://github.com/pcreech/spotify-integration/blob/main/LICENSE).

Development and AI-assistance practices are documented in
[CONTRIBUTING.md](CONTRIBUTING.md) and [AI_POLICY.md](AI_POLICY.md).

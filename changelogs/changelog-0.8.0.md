# 0.8.0 — Independent Firebot 5.67 plugin migration

This release is an independent GPL-3.0 fork of
[Oceanity/firebot-spotify](https://github.com/Oceanity/firebot-spotify).

## Changed

- Migrated from Firebot legacy startup-script APIs to the Firebot 5.67 plugin API.
- Updated Firebot type definitions to `@crowbartools/firebot-types`.
- Added plugin-managed registration for effects, events, variables, integrations,
  and HTTP routes.
- Preserved the legacy `oceanitySpotifyIntegration.js` filename and
  `oceanity-spotify` Firebot identifiers for configuration migration.
- Removed the legacy upstream version-check request.
- Updated the lyrics helper for Firebot's `/plugins` route base.
- Added CI coverage for type checking, tests, and production builds.

## Compatibility

Existing Firebot startup-script configurations should be migrated by Firebot
5.67 when the legacy-named plugin artifact replaces the old script. The fork's
Tampermonkey lyrics helper must be installed separately because Firebot changed
the custom HTTP route base.

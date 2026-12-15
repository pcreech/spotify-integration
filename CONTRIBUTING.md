# Contributing

Thanks for helping improve the unofficial Spotify Integration plugin.

## Before submitting a change

1. Read [AI_POLICY.md](AI_POLICY.md).
2. Keep changes focused and maintainable.
3. Run:

   ```bash
   npm ci
   npm test
   npm run build
   ```

4. Check `git diff --check`.
5. Update the changelog for user-visible changes.

## AI-assisted work

Material AI assistance must be disclosed in the commit or pull request. The
project's preferred trailer is:

```text
AI-Assisted-By: OpenCode with GPT-5.6 Luna
```

Human contributors remain responsible for reviewing, testing, licensing, and
maintaining the submitted work. See [AI_POLICY.md](AI_POLICY.md) for details.

## Compatibility changes

Changes to Firebot-facing filenames, identifiers, variable handles, effect
types, event IDs, integration IDs, or route behavior require explicit migration
analysis. Preserve backward compatibility where practical and document
intentional incompatibilities.

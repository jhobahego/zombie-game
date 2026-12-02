/**
 * Provider-managed identifiers: model IDs and the TTS voice name.
 *
 * Providers retire and rename these over time. Reading them from the
 * environment means a deprecation can be handled by changing a variable and
 * restarting, instead of a source change plus a new deployment.
 *
 * Defaults live here on purpose: the app keeps working with no configuration,
 * and the variables are an override, not a new requirement.
 *
 * Server-only. These read `process.env` at module scope, which Next.js inlines
 * as `undefined` in client bundles. Import this from route handlers only —
 * `src/lib/consts.ts` is the one that reaches the browser.
 */

export const STORY_MODEL =
  process.env.STORY_MODEL?.trim() || "gemini-3.5-flash-lite";

export const IMAGE_MODEL =
  process.env.IMAGE_MODEL?.trim() || "gemini-2.5-flash-image";

// Examples: "es-ES-Chirp3-HD-Zephyr" (female), "es-ES-Chirp3-HD-Algenib" (male).
// The language code sent to the API is derived from this name.
export const AUDIO_VOICE =
  process.env.AUDIO_VOICE?.trim() || "es-ES-Chirp3-HD-Zephyr";

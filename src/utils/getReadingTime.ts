const WORDS_PER_MINUTE = 200;

/**
 * Rough reading time in minutes, rounded up. Returns 1 for empty/short posts.
 */
export function getReadingTime(body: string | undefined): number {
  const words = body?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

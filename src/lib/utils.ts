// Tiny className joiner
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

// Shared "expo out" easing for all motion
export const EASE = [0.22, 1, 0.36, 1] as const;

export const analyticsTags = {
  clarity: "ykzf7m51xt",
  googleAnalytics: "G-7F6QGW6TPS",
  plausible: "batchbg.com",
} as const;

export type AnalyticsTags = typeof analyticsTags;

export function readAnalyticsTags(): AnalyticsTags {
  return analyticsTags;
}

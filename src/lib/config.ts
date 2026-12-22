export const config = {
  environment: process.env.VERCEL_ENV || "local",
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "unknown",
} as const;

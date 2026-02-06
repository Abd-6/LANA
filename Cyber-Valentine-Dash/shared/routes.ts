
import { z } from 'zod';
import { insertGameSessionSchema, gameSessions } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  game: {
    start: {
      method: 'POST' as const,
      path: '/api/game/start' as const,
      input: z.object({ sessionId: z.string() }),
      responses: {
        201: z.custom<typeof gameSessions.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    updateProgress: {
      method: 'PATCH' as const,
      path: '/api/game/:sessionId/progress' as const,
      input: z.object({ stage: z.enum(["scanner", "runner", "proposal", "completed"]) }),
      responses: {
        200: z.custom<typeof gameSessions.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

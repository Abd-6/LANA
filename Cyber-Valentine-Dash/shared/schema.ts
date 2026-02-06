
import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const gameSessions = pgTable("game_sessions", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(), // Client-side UUID
  currentStage: text("current_stage").notNull().default("scanner"), // scanner, runner, proposal, completed
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertGameSessionSchema = createInsertSchema(gameSessions).omit({ 
  id: true, 
  createdAt: true,
  completed: true 
});

// === EXPLICIT API CONTRACT TYPES ===
export type GameSession = typeof gameSessions.$inferSelect;
export type InsertGameSession = z.infer<typeof insertGameSessionSchema>;

export type CreateSessionRequest = { sessionId: string };
export type UpdateStageRequest = { stage: "scanner" | "runner" | "proposal" | "completed" };


import { db } from "./db";
import {
  gameSessions,
  type GameSession,
  type CreateSessionRequest,
  type UpdateStageRequest
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createSession(session: CreateSessionRequest): Promise<GameSession>;
  updateSessionStage(sessionId: string, stage: string): Promise<GameSession | undefined>;
  getSession(sessionId: string): Promise<GameSession | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createSession(session: CreateSessionRequest): Promise<GameSession> {
    const [newSession] = await db.insert(gameSessions)
      .values({ 
        sessionId: session.sessionId,
        currentStage: "scanner"
      })
      .returning();
    return newSession;
  }

  async updateSessionStage(sessionId: string, stage: string): Promise<GameSession | undefined> {
    const [updated] = await db.update(gameSessions)
      .set({ 
        currentStage: stage,
        completed: stage === "completed"
      })
      .where(eq(gameSessions.sessionId, sessionId))
      .returning();
    return updated;
  }

  async getSession(sessionId: string): Promise<GameSession | undefined> {
    const [session] = await db.select()
      .from(gameSessions)
      .where(eq(gameSessions.sessionId, sessionId));
    return session;
  }
}

export const storage = new DatabaseStorage();

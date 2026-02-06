import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { nanoid } from "nanoid";
import { useState } from "react";

// Types derived from schema
type GameStage = "scanner" | "runner" | "proposal" | "completed";

export function useGameSession() {
  // We manage sessionId in local state to persist across reloads if needed, 
  // or just generate a new one for this session.
  const [sessionId] = useState(() => {
    const existing = localStorage.getItem("valentine_session_id");
    if (existing) return existing;
    const newId = nanoid();
    localStorage.setItem("valentine_session_id", newId);
    return newId;
  });

  return { sessionId };
}

export function useStartGame() {
  return useMutation({
    mutationFn: async (sessionId: string) => {
      const res = await fetch(api.game.start.path, {
        method: api.game.start.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });
      if (!res.ok) throw new Error("Failed to start game");
      return api.game.start.responses[201].parse(await res.json());
    },
  });
}

export function useUpdateProgress() {
  return useMutation({
    mutationFn: async ({ sessionId, stage }: { sessionId: string, stage: GameStage }) => {
      const url = buildUrl(api.game.updateProgress.path, { sessionId });
      const res = await fetch(url, {
        method: api.game.updateProgress.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage }),
      });
      if (!res.ok) throw new Error("Failed to update progress");
      return api.game.updateProgress.responses[200].parse(await res.json());
    },
  });
}

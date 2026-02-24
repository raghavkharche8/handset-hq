import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // All functionality is handled on the frontend via mock data.
  // We just return the httpServer as required.

  return httpServer;
}

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  chatSessions: defineTable({
    userId: v.id("users"),
    sessionId: v.string(),
    agentId: v.string(),
    title: v.optional(v.string()),
    lastMessageAt: v.number(),
  }).index("by_user", ["userId"]),
  
  messages: defineTable({
    sessionId: v.string(),
    userId: v.id("users"),
    content: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
    timestamp: v.number(),
  }).index("by_session", ["sessionId", "timestamp"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});

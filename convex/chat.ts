import { v } from "convex/values";
import { query, mutation, action } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { api } from "./_generated/api";

export const getChatSessions = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    
    return await ctx.db
      .query("chatSessions")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

export const getMessages = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    
    return await ctx.db
      .query("messages")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .order("asc")
      .collect();
  },
});

export const createSession = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");
    
    const sessionId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const agentId = "691f00967b839a90b35c31f2";
    
    await ctx.db.insert("chatSessions", {
      userId,
      sessionId,
      agentId,
      lastMessageAt: Date.now(),
    });
    
    return sessionId;
  },
});

export const addMessage = mutation({
  args: {
    sessionId: v.string(),
    content: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");
    
    await ctx.db.insert("messages", {
      sessionId: args.sessionId,
      userId,
      content: args.content,
      role: args.role,
      timestamp: Date.now(),
    });
    
    // Update session last message time
    const session = await ctx.db
      .query("chatSessions")
      .filter((q) => q.eq(q.field("sessionId"), args.sessionId))
      .first();
    
    if (session) {
      await ctx.db.patch(session._id, {
        lastMessageAt: Date.now(),
        title: args.role === "user" && !session.title 
          ? args.content.slice(0, 50) + (args.content.length > 50 ? "..." : "")
          : session.title,
      });
    }
  },
});

export const sendMessageToLyzr = action({
  args: {
    sessionId: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args): Promise<string> => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");
    
    // Get user info for API call - handle both regular and anonymous users
    const user: any = await ctx.runQuery(api.auth.loggedInUser);
    let userIdentifier = user?.email;
    
    // For anonymous users, use their user ID as identifier
    if (!userIdentifier || user?.isAnonymous) {
      userIdentifier = `anonymous_${userId}`;
    }
    
    // Add user message to database
    await ctx.runMutation(api.chat.addMessage, {
      sessionId: args.sessionId,
      content: args.message,
      role: "user",
    });
    
    try {
      // Call Lyzr API
      const response: Response = await fetch('https://agent-prod.studio.lyzr.ai/v3/inference/chat/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'sk-default-19QoAZ0QK6onyF9F7RpKFQgCgBYmzL5F',
        },
        body: JSON.stringify({
          user_id: userIdentifier,
          agent_id: "691f00967b839a90b35c31f2",
          session_id: args.sessionId,
          message: args.message,
        }),
      });
      
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status}`);
      }
      
      const data: any = await response.json();
      let assistantMessage: string = data.response || "I apologize, but I couldn't process your request at the moment.";
      
      // Add romantic flair to responses for the love theme
      if (!assistantMessage.includes("💕") && !assistantMessage.includes("❤️") && !assistantMessage.includes("💖")) {
        assistantMessage = `💕 ${assistantMessage} ❤️`;
      }
      
      // Add assistant response to database
      await ctx.runMutation(api.chat.addMessage, {
        sessionId: args.sessionId,
        content: assistantMessage,
        role: "assistant",
      });
      
      return assistantMessage;
    } catch (error) {
      console.error("Lyzr API error:", error);
      
      // Add romantic error message to database
      await ctx.runMutation(api.chat.addMessage, {
        sessionId: args.sessionId,
        content: "💔 I'm sorry my love, I'm having trouble connecting right now. Please try again in a moment. 💕",
        role: "assistant",
      });
      
      throw error;
    }
  },
});

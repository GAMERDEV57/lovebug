import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { Heart, Send, Plus, MessageCircle, Sparkles, User } from "lucide-react";

export function ChatInterface() {
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const sessions = useQuery(api.chat.getChatSessions) || [];
  const messages = useQuery(api.chat.getMessages, 
    currentSessionId ? { sessionId: currentSessionId } : "skip"
  ) || [];
  
  const createSession = useMutation(api.chat.createSession);
  const sendMessage = useAction(api.chat.sendMessageToLyzr);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleNewChat = async () => {
    try {
      const sessionId = await createSession();
      setCurrentSessionId(sessionId);
    } catch (error) {
      toast.error("Failed to create new romantic chat");
    }
  };
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;
    
    let sessionId = currentSessionId;
    if (!sessionId) {
      sessionId = await createSession();
      setCurrentSessionId(sessionId);
    }
    
    const messageText = message;
    setMessage("");
    setIsLoading(true);
    
    try {
      await sendMessage({ sessionId, message: messageText });
    } catch (error) {
      toast.error("Failed to send love message");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex h-[calc(100vh-4rem)] bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-pink-200/50">
      {/* Sidebar */}
      <div className="w-80 bg-gradient-to-b from-pink-50 to-rose-50 border-r border-pink-200 flex flex-col">
        <div className="p-4 border-b border-pink-200">
          <button
            onClick={handleNewChat}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-3 rounded-xl font-medium hover:from-pink-600 hover:to-rose-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Love Chat
            <Heart className="w-4 h-4 fill-current" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {sessions.map((session) => (
            <button
              key={session._id}
              onClick={() => setCurrentSessionId(session.sessionId)}
              className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${
                currentSessionId === session.sessionId
                  ? "bg-pink-100 border-2 border-pink-300 shadow-md"
                  : "bg-white/70 hover:bg-pink-50 border-2 border-transparent hover:border-pink-200"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <MessageCircle className="w-4 h-4 text-pink-500" />
                <div className="font-medium text-gray-900 truncate">
                  {session.title || "New Love Story"}
                </div>
              </div>
              <div className="text-sm text-gray-500 flex items-center gap-1">
                <Heart className="w-3 h-3 text-pink-400 fill-current" />
                {new Date(session.lastMessageAt).toLocaleDateString()}
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {currentSessionId ? (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mb-4 animate-pulse">
                    <Heart className="w-8 h-8 text-white fill-current" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-pink-500" />
                    Start a romantic conversation
                    <Sparkles className="w-5 h-5 text-pink-500" />
                  </h3>
                  <p className="text-gray-600">
                    Share your heart! I'm here to spread love and answer your questions with care.
                  </p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg._id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] p-4 rounded-2xl ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg"
                          : "bg-gradient-to-r from-pink-50 to-rose-50 text-gray-800 border border-pink-200"
                      }`}
                    >
                      <div className="flex items-start gap-2 mb-2">
                        {msg.role === "user" ? (
                          <User className="w-4 h-4 mt-1 text-white" />
                        ) : (
                          <Heart className="w-4 h-4 mt-1 text-pink-500 fill-current" />
                        )}
                        <div className="whitespace-pre-wrap flex-1">{msg.content}</div>
                      </div>
                      <div
                        className={`text-xs flex items-center gap-1 ${
                          msg.role === "user" ? "text-pink-100" : "text-gray-500"
                        }`}
                      >
                        <Heart className="w-3 h-3 fill-current" />
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))
              )}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-2xl max-w-[70%] border border-pink-200">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-pink-500 fill-current animate-pulse" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                        <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                      </div>
                      <span className="text-gray-500 text-sm">Love AI is thinking...</span>
                      <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
            
            {/* Input */}
            <div className="border-t border-pink-200 p-6 bg-gradient-to-r from-pink-50/50 to-rose-50/50">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <div className="flex-1 relative">
                  <Heart className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-400 fill-current" />
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your heart..."
                    disabled={isLoading}
                    className="w-full pl-10 pr-4 py-3 border border-pink-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent disabled:opacity-50 bg-white/80"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!message.trim() || isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium hover:from-pink-600 hover:to-rose-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Love
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Heart className="w-10 h-10 text-white fill-current" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
                <Sparkles className="w-6 h-6 text-pink-500" />
                Welcome to LoveChat AI
                <Sparkles className="w-6 h-6 text-pink-500" />
              </h3>
              <p className="text-gray-600 mb-6 flex items-center justify-center gap-2">
                <Heart className="w-4 h-4 text-pink-500 fill-current" />
                Select a chat from the sidebar or start a new romantic conversation
                <Heart className="w-4 h-4 text-pink-500 fill-current" />
              </p>
              <button
                onClick={handleNewChat}
                className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-xl font-medium hover:from-pink-600 hover:to-rose-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
              >
                <Plus className="w-4 h-4" />
                Start New Love Chat
                <Heart className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

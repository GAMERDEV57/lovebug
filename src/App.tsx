import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { ChatInterface } from "./components/ChatInterface";
import { Footer } from "./components/Footer";
import { Heart, Sparkles } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-50 via-rose-50 to-red-50">
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-md h-16 flex justify-between items-center border-b border-pink-200/50 shadow-sm px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white fill-current" />
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
            LoveChat AI
          </h2>
          <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Romance Assistant
          </span>
        </div>
        <Authenticated>
          <SignOutButton />
        </Authenticated>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-4">
        <Content />
      </main>
      
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}

function Content() {
  const loggedInUser = useQuery(api.auth.loggedInUser);

  if (loggedInUser === undefined) {
    return (
      <div className="flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-pink-200 border-t-pink-600">
          <Heart className="w-6 h-6 text-pink-600 m-3" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto h-full">
      <Authenticated>
        <ChatInterface />
      </Authenticated>
      
      <Unauthenticated>
        <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Heart className="w-10 h-10 text-white fill-current" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-4">
              Welcome to LoveChat AI
            </h1>
            <p className="text-lg text-gray-600 mb-2 flex items-center justify-center gap-2">
              <Heart className="w-5 h-5 text-pink-500 fill-current" />
              Your romantic AI companion powered by love
              <Heart className="w-5 h-5 text-pink-500 fill-current" />
            </p>
            <p className="text-sm text-gray-500">
              Sign in to start your romantic conversation journey
            </p>
          </div>
          <SignInForm />
        </div>
      </Unauthenticated>
    </div>
  );
}

import { Heart, Shield, FileText } from "lucide-react";
import { useState } from "react";
import { TermsModal } from "./TermsModal";
import { PrivacyModal } from "./PrivacyModal";

export function Footer() {
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <>
      <footer className="bg-gradient-to-r from-pink-100 to-rose-100 border-t border-pink-200 py-6 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Made by FUNMAKERZ */}
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500 fill-current animate-pulse" />
              <span className="text-gray-700 font-medium">
                Made with love by{" "}
                <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent font-bold">
                  FUNMAKERZ
                </span>
              </span>
              <Heart className="w-5 h-5 text-pink-500 fill-current animate-pulse" />
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowTerms(true)}
                className="flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors duration-200 text-sm font-medium"
              >
                <FileText className="w-4 h-4" />
                Terms & Conditions
              </button>
              <div className="w-1 h-4 bg-pink-300 rounded-full"></div>
              <button
                onClick={() => setShowPrivacy(true)}
                className="flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors duration-200 text-sm font-medium"
              >
                <Shield className="w-4 h-4" />
                Privacy Policy
              </button>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-4 pt-4 border-t border-pink-200">
            <p className="text-xs text-gray-500 text-center leading-relaxed mb-2">
              <span className="font-semibold text-pink-600">🎉 Fun Project Notice:</span>{" "}
              This website is made purely for fun and entertainment! No hate intended - just spreading love and joy. 
              Use at your own risk and enjoy responsibly! 💕
            </p>
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              <span className="font-semibold text-pink-600">⚠️ Important Disclaimer:</span>{" "}
              By chatting or logging in, you acknowledge that you are responsible for any AI responses, 
              including flirtatious or inappropriate content. We collect your name and usage data to improve our service. 
              Use at your own discretion. 💕
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <TermsModal isOpen={showTerms} onClose={() => setShowTerms(false)} />
      <PrivacyModal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} />
    </>
  );
}

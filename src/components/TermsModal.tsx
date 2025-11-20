import { X, Heart, AlertTriangle, Shield, Users } from "lucide-react";

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6" />
            <h2 className="text-xl font-bold">Terms & Conditions</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="space-y-6">
            {/* Important Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-blue-500 mt-0.5 fill-current" />
                <div>
                  <h3 className="font-semibold text-blue-800 mb-2">Fun Project Notice</h3>
                  <p className="text-blue-700 text-sm">
                    This website is created purely for fun and entertainment! No hate intended - 
                    we're just here to spread love, joy, and good vibes. Enjoy responsibly! 🎉💕
                  </p>
                </div>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-800 mb-2">Important AI Disclaimer</h3>
                  <p className="text-red-700 text-sm">
                    By using LoveChat AI, you acknowledge that AI responses may include flirtatious, 
                    romantic, or potentially inappropriate content. You are solely responsible for 
                    your interactions and any consequences arising from AI-generated responses.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms Sections */}
            <div className="space-y-4">
              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-500 fill-current" />
                  1. Fun & Entertainment Purpose
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  LoveChat AI is created purely for fun, entertainment, and spreading positive vibes! 
                  This is a lighthearted project with no malicious intent. We're all about love, 
                  laughter, and good times. Use it to brighten your day! 🎉💕
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-500 fill-current" />
                  2. Acceptance of Terms
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  By accessing or using LoveChat AI, you agree to be bound by these Terms and Conditions. 
                  If you do not agree to these terms, please do not use our service.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5 text-pink-500" />
                  3. User Responsibility
                </h3>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• You are responsible for all AI interactions and responses</li>
                  <li>• You acknowledge AI may generate flirtatious or romantic content</li>
                  <li>• You must be 18+ to use this service</li>
                  <li>• You agree to use the service respectfully and legally</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">4. Data Collection</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We collect your name, email (if provided), chat messages, and usage data to 
                  improve our service. Anonymous users are tracked by unique identifiers.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">5. AI Content Disclaimer</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  LoveChat AI generates responses using artificial intelligence. Content may be:
                </p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4 mt-2">
                  <li>• Flirtatious or romantic in nature</li>
                  <li>• Potentially inappropriate or offensive</li>
                  <li>• Not representative of human opinions</li>
                  <li>• Generated without human oversight</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">6. Limitation of Liability</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  FUNMAKERZ is not liable for any damages, emotional distress, or consequences 
                  arising from AI-generated content or your use of this service.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">7. Service Availability</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We provide this service "as is" without warranties. Service may be interrupted 
                  or discontinued at any time without notice.
                </p>
              </section>
            </div>

            {/* Footer */}
            <div className="bg-pink-50 rounded-xl p-4 mt-6">
              <p className="text-sm text-gray-600 text-center">
                <Heart className="w-4 h-4 text-pink-500 fill-current inline mr-1" />
                Made with love by FUNMAKERZ • Last updated: {new Date().toLocaleDateString()}
                <Heart className="w-4 h-4 text-pink-500 fill-current inline ml-1" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

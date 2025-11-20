import { X, Shield, Heart, Database, Eye, Lock } from "lucide-react";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6" />
            <h2 className="text-xl font-bold">Privacy Policy</h2>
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
            {/* Introduction */}
            <div className="bg-pink-50 border border-pink-200 rounded-xl p-4">
              <p className="text-pink-800 text-sm leading-relaxed">
                <Heart className="w-4 h-4 text-pink-500 fill-current inline mr-1" />
                At FUNMAKERZ, we care about your privacy while providing you with a romantic AI experience. 
                This policy explains how we collect, use, and protect your information.
              </p>
            </div>

            {/* Privacy Sections */}
            <div className="space-y-4">
              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <Database className="w-5 h-5 text-pink-500" />
                  1. Information We Collect
                </h3>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-700">Personal Information:</h4>
                  <ul className="text-gray-600 text-sm space-y-1 ml-4">
                    <li>• Name (when provided during registration)</li>
                    <li>• Email address (for registered users)</li>
                    <li>• Unique user identifiers (for anonymous users)</li>
                  </ul>
                  
                  <h4 className="font-medium text-gray-700 mt-3">Usage Information:</h4>
                  <ul className="text-gray-600 text-sm space-y-1 ml-4">
                    <li>• Chat messages and conversations</li>
                    <li>• Session data and timestamps</li>
                    <li>• Device and browser information</li>
                    <li>• IP address and location data</li>
                  </ul>
                </div>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-pink-500" />
                  2. How We Use Your Information
                </h3>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Provide and improve our AI chat service</li>
                  <li>• Personalize your romantic AI experience</li>
                  <li>• Maintain chat history and sessions</li>
                  <li>• Analyze usage patterns for service improvement</li>
                  <li>• Ensure service security and prevent abuse</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-pink-500" />
                  3. Data Storage & Security
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-2">
                  Your data is stored securely using industry-standard encryption. We implement 
                  appropriate technical and organizational measures to protect your information.
                </p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Encrypted data transmission (HTTPS)</li>
                  <li>• Secure database storage</li>
                  <li>• Regular security audits</li>
                  <li>• Limited access controls</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">4. Data Sharing</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share data only in the following circumstances:
                </p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4 mt-2">
                  <li>• With your explicit consent</li>
                  <li>• To comply with legal obligations</li>
                  <li>• To protect our rights and safety</li>
                  <li>• With service providers (under strict confidentiality)</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">5. Your Rights</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-2">
                  You have the following rights regarding your personal data:
                </p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Access your stored information</li>
                  <li>• Request data correction or deletion</li>
                  <li>• Withdraw consent at any time</li>
                  <li>• Export your chat history</li>
                  <li>• Delete your account and associated data</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">6. Cookies & Tracking</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We use cookies and similar technologies to enhance your experience, 
                  maintain sessions, and analyze usage patterns. You can control cookie 
                  settings through your browser preferences.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">7. Children's Privacy</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our service is not intended for users under 18. We do not knowingly 
                  collect personal information from children. If you believe a child has 
                  provided us with personal information, please contact us immediately.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">8. Contact Us</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  If you have questions about this Privacy Policy or your data, 
                  please contact FUNMAKERZ through our support channels.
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

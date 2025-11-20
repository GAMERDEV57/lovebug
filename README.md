# 💕 LoveChat AI - Your Romantic AI Companion

A beautiful, romantic AI chat application built with React, Convex, and love! 💖

![LoveChat AI](./public/og-preview.png)

## 🌟 Features

- 💬 **Real-time AI Chat** - Powered by Lyzr AI with romantic personality
- 💕 **Beautiful UI** - Romantic pink/rose themed design with animations
- 🔐 **Authentication** - Email/password and anonymous login support
- 📱 **Responsive Design** - Works perfectly on all devices
- 💾 **Chat History** - Save and revisit your romantic conversations
- 🎉 **Fun & Entertainment** - Made purely for spreading love and joy!

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Vite
- **Backend**: Convex (Database, Auth, Real-time)
- **AI**: Lyzr AI Agent
- **Icons**: Lucide React
- **Notifications**: Sonner

## 🛠️ Local Development

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Convex account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd lovechat-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Convex**
   ```bash
   npx convex dev
   ```
   Follow the prompts to create a new Convex project.

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🌐 Deployment

### Deploy to Vercel

1. **Fork this repository** to your GitHub account

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your forked repository
   - Configure environment variables (see below)

3. **Environment Variables**
   Add these to your Vercel project settings:
   ```
   CONVEX_DEPLOYMENT=your-convex-deployment-name
   VITE_CONVEX_URL=https://your-deployment.convex.cloud
   ```

4. **Deploy**
   Vercel will automatically deploy your app!

### Get Environment Variables

1. **Convex Deployment Name**
   - Run `npx convex dev` in your project
   - Copy the deployment name from the dashboard URL
   - Example: `careful-ladybug-633`

2. **Convex URL**
   - Found in your Convex dashboard
   - Format: `https://your-deployment.convex.cloud`

## 📁 Project Structure

```
lovechat-ai/
├── src/
│   ├── components/
│   │   ├── ChatInterface.tsx    # Main chat interface
│   │   ├── Footer.tsx           # Footer with legal links
│   │   ├── TermsModal.tsx       # Terms & Conditions
│   │   └── PrivacyModal.tsx     # Privacy Policy
│   ├── App.tsx                  # Main app component
│   ├── SignInForm.tsx           # Authentication form
│   └── index.css                # Global styles
├── convex/
│   ├── schema.ts                # Database schema
│   ├── chat.ts                  # Chat functions
│   └── auth.ts                  # Authentication
├── public/
└── package.json
```

## 🎨 Customization

### Changing Colors
Edit `src/index.css` and `tailwind.config.js` to customize the romantic theme.

### AI Personality
Modify the AI responses in `convex/chat.ts` to change the romantic personality.

### Branding
Update the footer in `src/components/Footer.tsx` to change from FUNMAKERZ to your brand.

## 📜 Legal

- **Terms & Conditions**: Comprehensive terms covering AI behavior and user responsibility
- **Privacy Policy**: Detailed privacy policy explaining data collection and usage
- **Disclaimers**: Clear disclaimers about AI-generated content and entertainment purpose

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This website is created purely for fun and entertainment! No hate intended - we're just here to spread love, joy, and good vibes. The AI may generate flirtatious or romantic content. Use at your own risk and enjoy responsibly! 💕

## 💖 Made with Love

Created by **FUNMAKERZ** with lots of love and positive vibes! 

---

**Spread love, not hate! 💕✨**

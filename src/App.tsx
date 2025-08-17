import React from 'react';
import { ThemeToggle } from './components/ThemeToggle';
import { PixelBackground } from './components/PixelBackground';
import { WalletConnection } from './components/WalletConnection';
import { NetworkStatus } from './components/NetworkStatus';
import { useTheme } from './hooks/useTheme';
import { Gamepad2, Sparkles } from 'lucide-react';

function App() {
  useTheme(); // Initialize theme

  return (
    <div className="min-h-screen relative overflow-hidden transition-colors duration-500">
      <PixelBackground />
      
      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 dark:from-cyan-500 dark:to-blue-500 pixel-card flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-white pixel-icon" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white pixel-text drop-shadow-lg">
                Pixel Wallet
              </h1>
              <p className="text-white/80 text-sm pixel-text">
                Retro Web3 Connection
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
        <div className="space-y-8 w-full max-w-md">
          {/* Title section */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
              <h2 className="text-4xl font-bold text-white pixel-text drop-shadow-lg">
                Connect
              </h2>
              <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
            </div>
            <p className="text-white/90 text-lg pixel-text drop-shadow-md max-w-sm mx-auto">
              Enter the pixel dimension of Web3 and connect your wallet to begin your adventure
            </p>
          </div>

          {/* Wallet components */}
          <div className="space-y-6">
            <WalletConnection />
            <NetworkStatus />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-white/60 text-sm pixel-text">
            Powered by Reown AppKit • Built with ❤️ for the pixel community
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
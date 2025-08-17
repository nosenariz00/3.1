import React from 'react';
import { useAccount, useDisconnect, useEnsName } from 'wagmi';
import { Wallet, Copy, LogOut, User, Zap } from 'lucide-react';
import { PixelCard } from './PixelCard';
import { PixelButton } from './PixelButton';

export const WalletConnection: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { data: ensName } = useEnsName({ address });
  const { disconnect } = useDisconnect();

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
    }
  };

  if (isConnected && address) {
    return (
      <PixelCard className="p-6 max-w-md w-full" glowing>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 pixel-card flex items-center justify-center">
              <User className="w-6 h-6 text-white pixel-icon" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-gray-800 dark:text-white pixel-text">Connected</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <p className="text-sm text-gray-600 dark:text-gray-300 pixel-text">Wallet Active</p>
              </div>
            </div>
          </div>
          <Zap className="w-5 h-5 text-yellow-500 animate-pulse" />
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 pixel-card p-4 mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 pixel-text font-semibold">
            {ensName ? 'ENS Name:' : 'Address:'}
          </p>
          <div className="flex items-center justify-between bg-white dark:bg-gray-900 pixel-card p-3">
            <code className="text-sm font-mono text-gray-800 dark:text-white truncate pixel-text">
              {ensName || `${address.slice(0, 8)}...${address.slice(-6)}`}
            </code>
            <button
              onClick={copyAddress}
              className="ml-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 pixel-button transition-colors"
              title="Copy address"
            >
              <Copy className="w-4 h-4 text-gray-600 dark:text-gray-300 pixel-icon" />
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          <PixelButton
            onClick={() => (window as any).modal?.open()}
            variant="primary"
            className="flex-1"
          >
            <Wallet className="w-4 h-4 pixel-icon" />
            Manage
          </PixelButton>
          <PixelButton
            onClick={() => disconnect()}
            variant="warning"
            className="flex-1"
          >
            <LogOut className="w-4 h-4 pixel-icon" />
            Disconnect
          </PixelButton>
        </div>
      </PixelCard>
    );
  }

  return (
    <PixelCard className="p-8 max-w-md w-full text-center">
      <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 dark:from-cyan-500 dark:to-blue-500 pixel-card flex items-center justify-center mx-auto mb-6">
        <Wallet className="w-10 h-10 text-white pixel-icon" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 pixel-text">Connect Your Wallet</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-8 pixel-text">
        Connect your wallet to start using the application
      </p>
      <PixelButton
        onClick={() => (window as any).modal?.open()}
        variant="primary"
        size="lg"
        className="w-full"
      >
        <Wallet className="w-5 h-5 pixel-icon" />
        Connect Wallet
      </PixelButton>
    </PixelCard>
  );
};
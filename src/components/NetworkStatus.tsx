import React from 'react';
import { useAccount, useNetwork, useSwitchNetwork } from 'wagmi';
import { Globe, AlertCircle, CheckCircle, Wifi } from 'lucide-react';
import { PixelCard } from './PixelCard';
import { PixelButton } from './PixelButton';

const networkNames: Record<number, string> = {
  1: 'Ethereum',
  137: 'Polygon',
  42161: 'Arbitrum',
  10: 'Optimism',
  8453: 'Base',
};

export const NetworkStatus: React.FC = () => {
  const { isConnected } = useAccount();
  const { chain } = useNetwork();
  const { switchNetwork, isLoading, pendingChainId } = useSwitchNetwork();

  if (!isConnected) return null;

  return (
    <PixelCard className="p-4 max-w-md w-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 pixel-card flex items-center justify-center ${
            chain?.unsupported 
              ? 'bg-gradient-to-br from-red-500 to-red-600' 
              : 'bg-gradient-to-br from-green-500 to-emerald-500'
          }`}>
            {chain?.unsupported ? (
              <AlertCircle className="w-5 h-5 text-white pixel-icon" />
            ) : (
              <CheckCircle className="w-5 h-5 text-white pixel-icon" />
            )}
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-gray-800 dark:text-white pixel-text">
              {chain?.unsupported ? 'Unsupported Network' : 'Network Status'}
            </h3>
            <div className="flex items-center gap-2">
              <Wifi className="w-3 h-3 text-gray-500 dark:text-gray-400" />
              <p className="text-sm text-gray-600 dark:text-gray-300 pixel-text">
                {networkNames[chain?.id || 0] || chain?.name || 'Unknown'}
              </p>
            </div>
          </div>
        </div>
        <div className={`w-3 h-3 rounded-full ${
          chain?.unsupported ? 'bg-red-400 animate-pulse' : 'bg-green-400 animate-pulse'
        }`} />
      </div>

      {chain?.unsupported && (
        <div className="bg-red-50 dark:bg-red-900/20 pixel-card p-4">
          <p className="text-sm text-red-700 dark:text-red-300 mb-3 pixel-text">
            Please switch to a supported network to continue.
          </p>
          <div className="flex flex-wrap gap-2">
            {[1, 137, 42161, 10, 8453].map((chainId) => (
              <PixelButton
                key={chainId}
                onClick={() => switchNetwork?.(chainId)}
                variant="warning"
                size="sm"
                disabled={isLoading && pendingChainId === chainId}
              >
                {isLoading && pendingChainId === chainId ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Globe className="w-3 h-3 pixel-icon" />
                )}
                {networkNames[chainId]}
              </PixelButton>
            ))}
          </div>
        </div>
      )}

      {!chain?.unsupported && (
        <div className="bg-green-50 dark:bg-green-900/20 pixel-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-green-700 dark:text-green-300 pixel-text">
                Connected to {networkNames[chain?.id || 0] || chain?.name}
              </p>
              <p className="text-xs text-green-600 dark:text-green-400 pixel-text">
                Chain ID: {chain?.id}
              </p>
            </div>
            <PixelButton
              onClick={() => (window as any).modal?.open({ view: 'Networks' })}
              variant="success"
              size="sm"
            >
              <Globe className="w-3 h-3 pixel-icon" />
              Switch
            </PixelButton>
          </div>
        </div>
      )}
    </PixelCard>
  );
};
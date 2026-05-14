'use client';

import { useWallet } from '@/lib/wallet-context';
import { MOCK_WALLETS } from '@/lib/mockData';
import { useState } from 'react';

export const Header: React.FC = () => {
  const { address, isConnected, connect, disconnect } = useWallet();
  const [showWalletMenu, setShowWalletMenu] = useState(false);

  const handleConnect = (walletAddress: string) => {
    connect(walletAddress);
    setShowWalletMenu(false);
  };

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/30">
              <span className="text-lg font-bold text-white">V</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900 tracking-tight">Vault</h1>
          </div>

          {/* Wallet Connection */}
          <div className="relative">
            {isConnected && address ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowWalletMenu(!showWalletMenu)}
                  className="flex items-center space-x-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-100 transition-colors"
                >
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span>{formatAddress(address)}</span>
                </button>

                {showWalletMenu && (
                  <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg">
                    <div className="border-b border-gray-200 px-4 py-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase">Connected Wallet</p>
                      <p className="mt-1 font-mono text-sm text-gray-900">{address}</p>
                    </div>
                    <button
                      onClick={() => {
                        disconnect();
                        setShowWalletMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      Disconnect
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowWalletMenu(!showWalletMenu)}
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                  Connect Wallet
                </button>

                {showWalletMenu && (
                  <div className="absolute right-0 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg">
                    <div className="border-b border-gray-200 px-4 py-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase">Select a Wallet</p>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {MOCK_WALLETS.map((wallet) => (
                        <button
                          key={wallet}
                          onClick={() => handleConnect(wallet)}
                          className="w-full border-b border-gray-100 px-4 py-3 text-left text-sm hover:bg-gray-50 last:border-b-0"
                        >
                          <p className="font-mono text-xs text-gray-500">{wallet.slice(0, 10)}...{wallet.slice(-8)}</p>
                          <p className="mt-1 text-xs text-gray-600">Test Wallet</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

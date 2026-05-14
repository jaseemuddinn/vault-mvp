'use client';

import { UserFile, Access } from '@/lib/types';
import { useState } from 'react';
import { MOCK_ACCESS_GRANTS, MOCK_WALLETS } from '@/lib/mockData';
import { useWallet } from '@/lib/wallet-context';

interface ShareModalProps {
  file: UserFile | null;
  onClose: () => void;
  onShare: (walletAddress: string) => void;
  onRevoke: (walletAddress: string) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  file,
  onClose,
  onShare,
  onRevoke,
}) => {
  const { address } = useWallet();
  const [newAddress, setNewAddress] = useState('');
  const [isSharing, setIsSharing] = useState(false);

  if (!file) return null;

  const currentAccess =
    MOCK_ACCESS_GRANTS[address || ''] || ([] as Access[]);

  const handleShare = async () => {
    if (!newAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      alert('Please enter a valid Ethereum address');
      return;
    }

    setIsSharing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!MOCK_ACCESS_GRANTS[address!]) {
      MOCK_ACCESS_GRANTS[address!] = [];
    }

    const existingIndex = MOCK_ACCESS_GRANTS[address!].findIndex(
      (a) => a.viewerAddress === newAddress
    );

    if (existingIndex > -1) {
      MOCK_ACCESS_GRANTS[address!][existingIndex].isActive = true;
    } else {
      MOCK_ACCESS_GRANTS[address!].push({
        viewerAddress: newAddress,
        isActive: true,
        grantedAt: new Date().toISOString(),
      });
    }

    onShare(newAddress);
    setNewAddress('');
    setIsSharing(false);
  };

  const handleRevoke = async (walletAddress: string) => {
    const index = MOCK_ACCESS_GRANTS[address || '']?.findIndex(
      (a) => a.viewerAddress === walletAddress
    );
    if (index !== undefined && index > -1) {
      MOCK_ACCESS_GRANTS[address || ''][index].isActive = false;
      onRevoke(walletAddress);
    }
  };

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Share File</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mb-6 space-y-1 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50/50">
          <p className="text-sm font-medium text-gray-600">File</p>
          <p className="text-sm font-semibold text-gray-900">{file.fileName}</p>
          <p className="text-xs text-gray-500 font-mono mt-2">
            {file.ipfsUrl.split('/ipfs/')[1]}
          </p>
        </div>

        <div className="space-y-4">
          {/* Current Access List */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Who has access</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {currentAccess.filter((a) => a.isActive).length > 0 ? (
                currentAccess
                  .filter((a) => a.isActive)
                  .map((access) => (
                    <div
                      key={access.viewerAddress}
                      className="flex items-center justify-between rounded-lg bg-green-50/50 border border-green-100 p-3"
                    >
                      <div>
                        <p className="font-mono text-sm text-gray-900">
                          {formatAddress(access.viewerAddress)}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {new Date(access.grantedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRevoke(access.viewerAddress)}
                        className="text-xs text-red-600 hover:text-red-700 font-medium transition-colors"
                      >
                        Revoke
                      </button>
                    </div>
                  ))
              ) : (
                <p className="text-sm text-gray-500">No one has access yet</p>
              )}
            </div>
          </div>

          {/* Grant New Access */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Grant access</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Wallet address
                </label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm bg-white/50 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              {/* Quick Select Test Wallets */}
              <div>
                <p className="text-xs text-gray-500 mb-2 font-medium">Quick select:</p>
                <div className="grid grid-cols-2 gap-2">
                  {MOCK_WALLETS.filter((w) => w !== address).map((wallet) => (
                    <button
                      key={wallet}
                      onClick={() => setNewAddress(wallet)}
                      className="rounded-lg border border-gray-200 bg-white/50 hover:bg-white px-3 py-1.5 text-xs font-mono text-gray-600 transition-colors"
                    >
                      {formatAddress(wallet)}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleShare}
                disabled={isSharing}
                className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 transition-all"
              >
                {isSharing ? 'Sharing...' : 'Grant Access'}
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg border border-gray-200 hover:border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors\"
        >
          Close
        </button>
      </div>
    </div>
  );
};

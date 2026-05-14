'use client';

import { UserFile } from '@/lib/types';
import { useWallet } from '@/lib/wallet-context';
import { MOCK_FILES, MOCK_ACCESS_GRANTS } from '@/lib/mockData';
import { useState } from 'react';
import { FileGallery } from './file-gallery';

export const SharedWithMe: React.FC = () => {
  const { address, isConnected } = useWallet();
  const [viewingAddress, setViewingAddress] = useState('');
  const [sharedFiles, setSharedFiles] = useState<UserFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleViewShared = async () => {
    if (!viewingAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      setError('Please enter a valid Ethereum address');
      return;
    }

    if (viewingAddress === address) {
      setError('Cannot view your own files here. Use "My Files" tab instead');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Check if current user has access
    const ownerGrants = MOCK_ACCESS_GRANTS[viewingAddress] || [];
    const hasAccess = ownerGrants.some(
      (grant) => grant.viewerAddress === address && grant.isActive
    );

    if (!hasAccess) {
      setError('You do not have access to this wallet\'s files');
      setSharedFiles([]);
      setIsLoading(false);
      return;
    }

    // Get files from that wallet
    const files = MOCK_FILES[viewingAddress] || [];
    setSharedFiles(files);
    setIsLoading(false);
  };

  if (!isConnected) {
    return (
      <div className="rounded-2xl border border-yellow-200 bg-yellow-50/50 p-6">
        <p className="text-yellow-800 text-sm font-medium">Connect your wallet to view shared files</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">View Shared Files</h2>
        <p className="text-sm text-gray-600 mb-4">
          Enter a wallet address to view files shared with you
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Owner's Wallet
            </label>
            <input
              type="text"
              value={viewingAddress}
              onChange={(e) => setViewingAddress(e.target.value)}
              placeholder="0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59"
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm bg-white/50 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50/50 p-3">
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <button
            onClick={handleViewShared}
            disabled={isLoading}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 transition-all"
          >
            {isLoading ? 'Loading...' : 'View Shared Files'}
          </button>
        </div>
      </div>

      {sharedFiles.length > 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Shared by {viewingAddress.slice(0, 6)}...{viewingAddress.slice(-4)}
          </h3>
          <div>
            <FileGallery files={sharedFiles} />
          </div>
        </div>
      )}
    </div>
  );
};

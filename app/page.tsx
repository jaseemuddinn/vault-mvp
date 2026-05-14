'use client';

import { useState } from 'react';
import { Header, FileUpload, FileGallery, ShareModal, SharedWithMe } from '@/components';
import { useWallet } from '@/lib/wallet-context';
import { MOCK_FILES } from '@/lib/mockData';
import { UserFile } from '@/lib/types';

export default function Home() {
  const { address, isConnected } = useWallet();
  const [activeTab, setActiveTab] = useState<'upload' | 'shared' | 'view'>('upload');
  const [shareModalFile, setShareModalFile] = useState<UserFile | null>(null);
  const [files, setFiles] = useState<UserFile[]>([]);
  const [shareSuccess, setShareSuccess] = useState('');

  // Load user's files when wallet is connected
  const userFiles = isConnected && address ? (MOCK_FILES[address] || []) : [];

  const handleFileUpload = (file: UserFile) => {
    setFiles([...files, file]);
    setShareSuccess(`File "${file.fileName}" uploaded successfully!`);
    setTimeout(() => setShareSuccess(''), 3000);
  };

  const handleShare = (walletAddress: string) => {
    setShareSuccess(`Access granted to ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`);
    setShareModalFile(null);
    setTimeout(() => setShareSuccess(''), 3000);
  };

  const handleRevoke = (walletAddress: string) => {
    setShareSuccess(`Access revoked from ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`);
  };

  const allFiles = [...userFiles, ...files];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          {!isConnected && (
            <div className="mb-16 space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight\">
                  Decentralized<br />
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent\">File Storage</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl">
                  Store, share, and manage files on IPFS with complete control. No servers, no censorship.
                </p>
              </div>
              <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                Get Started
              </button>
            </div>
          )}

          {/* Success Message */}
          {shareSuccess && (
            <div className="fixed top-6 right-6 max-w-sm rounded-xl bg-green-50 border border-green-200 p-4 text-green-800 text-sm font-medium shadow-lg animate-in slide-in-from-top-2 z-40">
              {shareSuccess}
            </div>
          )}

          {isConnected && (
            <>
              {/* Tabs */}
              <div className="mb-8 flex space-x-1 border-b border-gray-200\">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`px-4 py-3 font-medium text-sm transition-all ${ activeTab === 'upload'
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Upload
                </button>
                <button
                  onClick={() => setActiveTab('view')}
                  className={`px-4 py-3 font-medium text-sm transition-all ${
                    activeTab === 'view'
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Shared with Me
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'upload' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="mb-4 text-2xl font-bold text-gray-900">Upload Files</h2>
                    <FileUpload onFileUpload={handleFileUpload} />
                  </div>

                  {allFiles.length > 0 && (
                    <div>
                      <h2 className="mb-4 text-2xl font-bold text-gray-900">My Files ({allFiles.length})</h2>
                      <FileGallery
                        files={allFiles}
                        onShare={(file) => setShareModalFile(file)}
                      />
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'view' && (
                <SharedWithMe />
              )}
            </>
          )}

          {/* Info Cards */}
          {!isConnected && (
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-sm p-8 hover:shadow-lg transition-all">
                <div className="mb-4 inline-flex items-center justify-center h-10 w-10 rounded-xl bg-blue-100">
                  <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">Complete Control</h3>
                <p className="mt-2 text-sm text-gray-600">
                  You control who has access to your files, always
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-sm p-8 hover:shadow-lg transition-all">
                <div className="mb-4 inline-flex items-center justify-center h-10 w-10 rounded-xl bg-green-100">
                  <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">Decentralized</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Files stored on IPFS, no central servers or censorship
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-sm p-8 hover:shadow-lg transition-all">
                <div className="mb-4 inline-flex items-center justify-center h-10 w-10 rounded-xl bg-purple-100">
                  <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">Permanent</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Files are censorship-resistant and permanently stored
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Share Modal */}
      <ShareModal
        file={shareModalFile}
        onClose={() => setShareModalFile(null)}
        onShare={handleShare}
        onRevoke={handleRevoke}
      />

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p className="font-medium">Decentralized File Storage & Sharing</p>
            <p className="mt-1 text-xs text-gray-500">Built with Next.js, Tailwind & IPFS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

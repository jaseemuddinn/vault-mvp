'use client';

import { useWallet } from '@/lib/wallet-context';
import { MOCK_FILES, generateMockFile } from '@/lib/mockData';
import { useState } from 'react';
import { UserFile } from '@/lib/types';

interface FileUploadProps {
  onFileUpload: (file: UserFile) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const { address, isConnected } = useWallet();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const getFileType = (fileName: string): string => {
    const ext = fileName.split('.').pop()?.toLowerCase() || '';
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return 'image';
    if (['pdf'].includes(ext)) return 'pdf';
    if (['doc', 'docx', 'txt'].includes(ext)) return 'document';
    if (['ppt', 'pptx'].includes(ext)) return 'presentation';
    if (['xls', 'xlsx'].includes(ext)) return 'spreadsheet';
    return 'document';
  };

  const simulateUpload = async (fileName: string) => {
    setIsUploading(true);
    setUploadProgress(0);

    for (let i = 0; i <= 100; i += 10) {
      setUploadProgress(i);
      await new Promise((resolve) => setTimeout(resolve, 200));
    }

    setUploadProgress(100);
    const mockFile = generateMockFile(fileName, address!, getFileType(fileName));
    if (!MOCK_FILES[address!]) {
      MOCK_FILES[address!] = [];
    }
    MOCK_FILES[address!].unshift(mockFile);
    onFileUpload(mockFile);
    setIsUploading(false);
    setUploadProgress(0);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      simulateUpload(file.name);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      simulateUpload(file.name);
    }
  };

  if (!isConnected) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/50 p-8 text-center">
        <p className="text-gray-600">Connect your wallet to upload files</p>
      </div>
    );
  }

  return (
    <div
      onDragOver={() => setIsDragging(true)}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`rounded-2xl border-2 border-dashed transition-all duration-300 ${
        isDragging
          ? 'border-blue-500 bg-blue-50/50 scale-[1.01]'
          : 'border-gray-200 bg-white/50 hover:border-blue-300 hover:bg-white/80'
      }`}
    >
      <div className="p-12 text-center space-y-4">
        {isUploading ? (
          <div className="space-y-6">
            <div className="inline-flex items-center justify-center">
              <div className="relative h-16 w-16">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-10"></div>
                <svg
                  className="h-16 w-16 animate-spin text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Uploading to IPFS...</p>
              <p className="text-xs text-gray-500 mt-1">{uploadProgress}%</p>
            </div>
            <div className="mx-auto w-48 rounded-full bg-gray-200/50 h-1.5 overflow-hidden backdrop-blur-sm">
              <div
                className="bg-gradient-to-r from-blue-600 to-cyan-500 h-full transition-all duration-300 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <>
            <div className="inline-flex items-center justify-center">
              <div className="relative h-14 w-14">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-10"></div>
                <svg
                  className="h-14 w-14 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                  />
                </svg>
              </div>
            </div>
            <label className="cursor-pointer block">
              <p className="text-base font-semibold text-gray-900">
                Drop files here, or <span className="text-blue-600 hover:text-blue-700">browse</span>
              </p>
              <p className="mt-2 text-sm text-gray-500">
                PNG, JPG, PDF, DOCX, PPTX • Up to 100MB
              </p>
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.mp4,.avi,.mov"
              />
            </label>
          </>
        )}
      </div>
    </div>
  );
};

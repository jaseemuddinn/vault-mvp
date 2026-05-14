'use client';

import { UserFile } from '@/lib/types';
import { useState } from 'react';

interface FileGalleryProps {
  files: UserFile[];
  onShare?: (file: UserFile) => void;
}

const getFileIcon = (fileType: string) => {
  switch (fileType) {
    case 'image':
      return (
        <svg className="h-8 w-8 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 13H5v-2h14v2z" />
        </svg>
      );
    case 'pdf':
      return (
        <svg className="h-8 w-8 text-red-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
        </svg>
      );
    case 'document':
      return (
        <svg className="h-8 w-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
        </svg>
      );
    case 'presentation':
      return (
        <svg className="h-8 w-8 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
        </svg>
      );
    case 'spreadsheet':
      return (
        <svg className="h-8 w-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
        </svg>
      );
    default:
      return (
        <svg className="h-8 w-8 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
        </svg>
      );
  }
};

export const FileGallery: React.FC<FileGalleryProps> = ({ files, onShare }) => {
  const [selectedFile, setSelectedFile] = useState<UserFile | null>(null);
  const [expandedFile, setExpandedFile] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (files.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-16 text-center\">
        <div className="mb-4 inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gray-100\">
          <svg
            className="h-6 w-6 text-gray-400\"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900\">No files yet</h3>
        <p className="mt-1 text-sm text-gray-500\">Upload your first file to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {files.map((file) => (
        <div
          key={file.id}
          className="rounded-xl border border-gray-200/50 bg-white/70 backdrop-blur-sm hover:bg-white hover:shadow-md transition-all duration-200"
        >
          <div
            className="flex cursor-pointer items-center justify-between p-4\"
            onClick={() => setExpandedFile(expandedFile === file.id ? null : file.id)}
          >
            <div className="flex items-center space-x-4 flex-1\">
              <div className="rounded-lg bg-gradient-to-br from-gray-100 to-gray-50 p-3\">{getFileIcon(file.fileType)}</div>
              <div className="flex-1 min-w-0\">
                <h3 className="font-medium text-gray-900 truncate\">{file.fileName}</h3>
                <p className="text-sm text-gray-500\">{formatDate(file.uploadDate)}</p>
              </div>
            </div>
            <button
              className="ml-4 rounded-lg bg-blue-50/50 hover:bg-blue-100/50 px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onShare?.(file);
              }}
            >
              Share
            </button>
          </div>

          {expandedFile === file.id && (
            <div className="border-t border-gray-100 bg-gradient-to-br from-gray-50 to-white p-4">
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">IPFS Hash</p>
                  <p className="mt-1 break-all font-mono text-sm text-gray-600 bg-white rounded-lg p-2">
                    {file.ipfsUrl.split('/ipfs/')[1]}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">File Type</p>
                  <p className="mt-1 text-sm text-gray-900 capitalize">{file.fileType}</p>
                </div>
                <a
                  href={file.ipfsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                  View File
                </a>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

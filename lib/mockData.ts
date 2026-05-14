import { UserFile, Access, FileAccessGrant } from './types';

// Mock wallet addresses
export const MOCK_WALLETS = [
  '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59',
  '0x1234567890AbCdEf1234567890AbCdEf12345678',
  '0xAbCdEf1234567890AbCdEf1234567890AbCdEf12',
  '0x9876543210FeDcBa9876543210FeDcBa98765432',
];

// Mock user files (for the current user's vault)
export const MOCK_FILES: Record<string, UserFile[]> = {
  '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59': [
    {
      id: '1',
      ipfsUrl: 'https://gateway.pinata.cloud/ipfs/QmVCkh47MPsV5Ry6cHEyuLBGFR3SBp8J5mDqmGPiZgvUc',
      fileName: 'project-proposal.pdf',
      fileType: 'pdf',
      uploadDate: '2026-05-12T10:30:00Z',
      owner: '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59',
    },
    {
      id: '2',
      ipfsUrl: 'https://gateway.pinata.cloud/ipfs/QmXQPV5PJ8W9YzT4LjZkX8kP7VxYZ6kA2B3C4D5E6F7G8',
      fileName: 'architecture.png',
      fileType: 'image',
      uploadDate: '2026-05-11T14:20:00Z',
      owner: '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59',
    },
    {
      id: '3',
      ipfsUrl: 'https://gateway.pinata.cloud/ipfs/QmABCDEFGHIJKLMNOPQRSTUVWXYZ123456789abcdef',
      fileName: 'whitepaper.docx',
      fileType: 'document',
      uploadDate: '2026-05-10T09:15:00Z',
      owner: '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59',
    },
    {
      id: '4',
      ipfsUrl: 'https://gateway.pinata.cloud/ipfs/QmPQRSTUVWXYZ123456789abcdefGHIJKLMNOPQRST',
      fileName: 'presentation.pptx',
      fileType: 'presentation',
      uploadDate: '2026-05-09T11:45:00Z',
      owner: '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59',
    },
  ],
  '0x1234567890AbCdEf1234567890AbCdEf12345678': [
    {
      id: '5',
      ipfsUrl: 'https://gateway.pinata.cloud/ipfs/QmFGHIJKLMNOPQRSTUVWXYZ123456789abcdefghijk',
      fileName: 'shared-document.pdf',
      fileType: 'pdf',
      uploadDate: '2026-05-08T13:20:00Z',
      owner: '0x1234567890AbCdEf1234567890AbCdEf12345678',
    },
  ],
};

// Mock access grants
export const MOCK_ACCESS_GRANTS: Record<string, Access[]> = {
  '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59': [
    {
      viewerAddress: '0x1234567890AbCdEf1234567890AbCdEf12345678',
      isActive: true,
      grantedAt: '2026-05-12T10:30:00Z',
    },
    {
      viewerAddress: '0xAbCdEf1234567890AbCdEf1234567890AbCdEf12',
      isActive: true,
      grantedAt: '2026-05-11T14:20:00Z',
    },
  ],
};

// Mock shared access (files others have shared with current user)
export const MOCK_SHARED_ACCESS: FileAccessGrant[] = [
  {
    ownerAddress: '0x1234567890AbCdEf1234567890AbCdEf12345678',
    viewerAddress: '0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59',
    fileUrl: 'https://gateway.pinata.cloud/ipfs/QmFGHIJKLMNOPQRSTUVWXYZ123456789abcdefghijk',
    grantedAt: '2026-05-08T13:20:00Z',
  },
];

// Mock upload counter
export let uploadCounter = 4;

export const generateMockCID = (): string => {
  uploadCounter++;
  const chars = 'QmABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz';
  let result = 'Qm';
  for (let i = 0; i < 44; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const generateMockFile = (
  fileName: string,
  owner: string,
  fileType: string
): UserFile => {
  return {
    id: String(uploadCounter + 1),
    ipfsUrl: `https://gateway.pinata.cloud/ipfs/${generateMockCID()}`,
    fileName,
    fileType,
    uploadDate: new Date().toISOString(),
    owner,
  };
};

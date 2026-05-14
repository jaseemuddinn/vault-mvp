export interface UserFile {
  id: string;
  ipfsUrl: string;
  fileName: string;
  fileType: string;
  uploadDate: string;
  owner: string;
}

export interface Access {
  viewerAddress: string;
  isActive: boolean;
  grantedAt: string;
}

export interface User {
  address: string;
  connectedAt: string;
  isConnected: boolean;
}

export interface FileAccessGrant {
  ownerAddress: string;
  viewerAddress: string;
  fileUrl: string;
  grantedAt: string;
}

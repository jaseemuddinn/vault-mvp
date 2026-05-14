# Vault3 MVP - Decentralized File Storage & Sharing Platform

A showcase MVP of Vault3, a decentralized Web3 file storage and sharing platform using IPFS and Ethereum. This version features full frontend functionality with dummy data for demonstration purposes.

## Features

- ✅ **Wallet Connection** - Connect test wallets via mock MetaMask integration
- ✅ **File Upload** - Upload files to mock IPFS with progress tracking
- ✅ **File Gallery** - Browse and manage uploaded files
- ✅ **File Sharing** - Grant and revoke access to other wallet addresses
- ✅ **View Shared Files** - Access files shared by other users
- ✅ **Responsive Design** - Beautiful UI built with Next.js and Tailwind CSS
- ✅ **Mock Data** - Pre-loaded test data for demonstration

## Quick Start

### Installation

```bash
cd vault3-mvp
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Connecting a Wallet

1. Click "Connect Wallet" in the header
2. Select a test wallet address from the dropdown
3. Your wallet is now connected

### Uploading Files

1. Navigate to the "Upload & My Files" tab
2. Drag and drop a file or click to browse
3. File upload progress will be displayed
4. File will appear in your file gallery

### Sharing Files

1. Click the "Share" button on any file
2. Enter a wallet address or select a quick test wallet
3. Click "Grant Access"
4. The user can now see your file

### Viewing Shared Files

1. Go to the "View Shared" tab
2. Enter the owner's wallet address
3. Click "View Shared Files"
4. You'll see all files they've shared with you (if you have access)

## Test Wallets

The app includes 4 mock wallets for testing:

- `0x742d35Cc6634C0532925a3b844Bc400e5FD0Ff59` (has some pre-loaded files)
- `0x1234567890AbCdEf1234567890AbCdEf12345678`
- `0xAbCdEf1234567890AbCdEf1234567890AbCdEf12`
- `0x9876543210FeDcBa9876543210FeDcBa98765432`

## Project Structure

```
vault3-mvp/
├── app/
│   ├── layout.tsx          # Root layout with wallet provider
│   ├── page.tsx            # Main dashboard
│   └── globals.css         # Global styles
├── components/
│   ├── header.tsx          # Navigation header
│   ├── file-upload.tsx     # File upload component
│   ├── file-gallery.tsx    # File gallery display
│   ├── share-modal.tsx     # Share/access control modal
│   ├── shared-with-me.tsx  # View shared files
│   └── index.ts            # Component exports
├── lib/
│   ├── types.ts            # TypeScript type definitions
│   ├── mockData.ts         # Mock data and utilities
│   └── wallet-context.tsx  # Wallet context provider
└── public/                 # Static assets
```

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **UI Components**: Custom React components

## Features Walkthrough

### 1. Wallet Management

- Mock wallet connection via context API
- LocalStorage persistence
- Real-time account switching

### 2. File Upload

- Simulated progress tracking
- File type detection (images, PDFs, documents, etc.)
- Mock IPFS CID generation
- Automatic file gallery updates

### 3. Access Control

- Wallet-based permission system
- Grant/revoke access functionality
- Access list management
- Quick test wallet selection

### 4. Shared Files Viewing

- Enter owner address to view shared content
- Access validation with error messages
- File details and direct IPFS gateway links

## Future Enhancements

For a production version, consider:

- Real IPFS integration via Pinata API
- Ethereum smart contract deployment
- MetaMask Web3 wallet integration
- Client-side file encryption
- Multi-file uploads
- File versioning
- Activity logs and audit trails
- Dark mode support

## MVP Notes

This is a showcase MVP with the following characteristics:

- **Frontend-only**: All functionality is simulated on the client
- **Mock Data**: File uploads, shares, and access control use in-memory storage
- **No Backend**: No server or blockchain interactions
- **Perfect for Demos**: Ideal for presentations and UI/UX evaluation
- **Easy to Extend**: Ready to integrate with real IPFS and Ethereum

## License

MIT

## Author

Built for Vault3 MVP Project

## Support

For issues or questions, please contact the development team.

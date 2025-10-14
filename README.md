# Farcaster Social Token Launchpad

Launch, manage, and grow your Farcaster community tokens on Base with advanced tokenomics.

## Features

- 🚀 **No-Code Token Launch**: Intuitive wizard for configuring tokenomics
- 📊 **Advanced Analytics**: Real-time insights on token performance
- 💰 **Bonding Curves**: Customizable price discovery mechanisms
- 🔒 **Security Features**: Anti-bot measures and liquidity locking
- 🎯 **Farcaster Integration**: Native social engagement and notifications
- ⚡ **Gas Sponsorship**: Seamless user experience with sponsored transactions

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet**: OnchainKit + Coinbase Wallet
- **Social**: Farcaster MiniKit
- **Styling**: Tailwind CSS
- **Charts**: Recharts

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file:
   ```
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_cdp_api_key
   NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
   NEXT_PUBLIC_BASE_CHAIN_ID=8453
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Architecture

- `/app` - Next.js App Router pages and layouts
- `/components` - React components
- `/lib` - Utility functions and types
- `/public` - Static assets and Farcaster manifest

## Key Components

- **LaunchpadDashboard**: Main application shell
- **TokenomicsConfig**: Token parameter configuration
- **BondingCurvePreview**: Visual bonding curve editor
- **AnalyticsDashboard**: Real-time token analytics
- **MyTokens**: Token management interface

## Deployment

Deploy to Vercel:

```bash
vercel deploy
```

## License

MIT

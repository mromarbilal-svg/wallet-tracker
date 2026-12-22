# Wallet Tracker

Look up any Ethereum address or ENS name and see its native and token balances on Ethereum, Base, Arbitrum and Polygon, read live from the blockchain.

**Live demo:** https://wallet-tracker-rose-nine.vercel.app

![Wallet Tracker screenshot](docs/screenshot.png)

## Features

- Switch between Ethereum, Base, Arbitrum and Polygon
- Native balance (ETH or POL) plus ERC-20 token balances for each chain
- ETH balance plus ERC-20 token balances (USDC, USDT, DAI, WBTC)
- Connect your MetaMask wallet to see your own balances
- Input validation, loading state and error handling

## Tech Stack

- React + TypeScript (Vite)
- [viem](https://viem.sh) for talking to Ethereum
- Deployed on Vercel

## How it works

- A **public client** reads from Ethereum mainnet through a public RPC node. No wallet or API key is needed to read.
- ENS names are resolved to addresses with `getEnsAddress`, which reads the ENS smart contracts.
- Token balances come from calling `balanceOf` on each token's ERC-20 contract with `readContract`. All tokens are fetched in parallel with `Promise.all`.
- Raw amounts are converted with each token's own decimals (6 for USDC, 18 for DAI and so on), and only rounded for display.
- **Connect Wallet** uses a wallet client through MetaMask (`window.ethereum`). The app only ever receives the public address, never a private key.

- Each chain has its own config (`src/chains.ts`) with its token contract addresses, since the same token has a different contract on every chain. ENS names are always resolved on Ethereum mainnet, where ENS lives.

## Running it locally

    git clone https://github.com/mromarbilal-svg/wallet-tracker.git
    cd wallet-tracker
    npm install
    npm run dev

## Next steps

- Support more chains (Base, Arbitrum, Polygon)
- Show recent transactions
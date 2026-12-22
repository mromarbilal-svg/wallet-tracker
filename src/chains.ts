import type { Address, Chain } from 'viem'
import { arbitrum, base, mainnet, polygon } from 'viem/chains'

type Token = {
    symbol: string
    address: Address
    decimals: number
}

type ChainConfig = {
    name: string
    chain: Chain
    tokens: Token[]
}

export const CHAINS: ChainConfig[] = [
    {
        name: 'Ethereum',
        chain: mainnet,
        tokens: [
            { symbol: 'USDC', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', decimals: 6 },
            { symbol: 'USDT', address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', decimals: 6 },
            { symbol: 'DAI', address: '0x6B175474E89094C44Da98b954EedeAC495271d0F', decimals: 18 },
            { symbol: 'WBTC', address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', decimals: 8 },
        ],
    },
    {
        name: 'Base',
        chain: base,
        tokens: [
            { symbol: 'USDC', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', decimals: 6 },
        ],
    },
    {
        name: 'Arbitrum',
        chain: arbitrum,
        tokens: [
            { symbol: 'USDC', address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831', decimals: 6 },
            { symbol: 'USDT', address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', decimals: 6 },
        ],
    },
    {
        name: 'Polygon',
        chain: polygon,
        tokens: [
            { symbol: 'USDC', address: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359', decimals: 6 },
            { symbol: 'USDT', address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', decimals: 6 },
        ],
    },
]
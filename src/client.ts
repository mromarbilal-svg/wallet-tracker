import { createPublicClient, http, type Chain } from 'viem'
import { mainnet } from 'viem/chains'

export const client = createPublicClient({
    chain: mainnet,
    transport: http(),
})

export function getClient(chain: Chain) {
    return createPublicClient({
        chain,
        transport: http(),
    })
}
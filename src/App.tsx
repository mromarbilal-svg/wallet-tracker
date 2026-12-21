import { useState } from 'react'
import { createWalletClient, custom, erc20Abi, formatEther, formatUnits, isAddress } from 'viem'
import { mainnet } from 'viem/chains'
import 'viem/window'
import { normalize } from 'viem/ens'
import { client } from './client'

const TOKENS = [
  { symbol: 'USDC', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', decimals: 6 },
  { symbol: 'USDT', address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', decimals: 6 },
  { symbol: 'DAI', address: '0x6B175474E89094C44Da98b954EedeAC495271d0F', decimals: 18 },
  { symbol: 'WBTC', address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', decimals: 8 },
] as const

type TokenBalance = {
  symbol: string
  amount: string
}

function formatAmount(value: string) {
  return Number(value).toLocaleString('en-US', { maximumFractionDigits: 4 })
}

function App() {
  const [address, setAddress] = useState('')
  const [balance, setBalance] = useState('')
  const [tokenBalances, setTokenBalances] = useState<TokenBalance[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function connectWallet() {
    setError('')

    if (!window.ethereum) {
      setError('MetaMask is not installed')
      return
    }

    try {
      const walletClient = createWalletClient({
        chain: mainnet,
        transport: custom(window.ethereum),
      })
      const [account] = await walletClient.requestAddresses()
      setAddress(account)
    } catch {
      setError('Wallet connection was rejected')
    }
  }

  async function checkBalance() {
    setError('')
    setBalance('')
    setTokenBalances([])
    setLoading(true)

    try {
      let target: string = address

      if (address.endsWith('.eth')) {
        const resolved = await client.getEnsAddress({ name: normalize(address) })
        if (!resolved) {
          setError('That ENS name does not exist')
          return
        }
        target = resolved
      }

      if (!isAddress(target)) {
        setError('That is not a valid Ethereum address or ENS name')
        return
      }

      const wei = await client.getBalance({ address: target })
      setBalance(formatEther(wei))

      const results = await Promise.all(
        TOKENS.map(async (token) => {
          const raw = await client.readContract({
            address: token.address,
            abi: erc20Abi,
            functionName: 'balanceOf',
            args: [target],
          })
          return { symbol: token.symbol, amount: formatUnits(raw, token.decimals) }
        })
      )
      setTokenBalances(results)
    } catch {
      setError('Could not fetch the balance. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Wallet Tracker</h1>
        <button className="secondary" onClick={connectWallet}>
          Connect Wallet
        </button>
      </div>

      <div className="search">
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="0x... or name.eth"
        />
        <button onClick={checkBalance} disabled={loading}>
          {loading ? 'Loading...' : 'Check balance'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {balance && (
        <div className="card">
          <p className="eth">{formatAmount(balance)} ETH</p>
          {tokenBalances.map((token) => (
            <div className="token" key={token.symbol}>
              <span className="token-symbol">{token.symbol}</span>
              <span>{formatAmount(token.amount)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
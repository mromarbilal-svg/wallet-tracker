import { useState } from 'react'
import { createWalletClient, custom, erc20Abi, formatUnits, isAddress } from 'viem'
import { mainnet } from 'viem/chains'
import 'viem/window'
import { normalize } from 'viem/ens'
import { CHAINS } from './chains'
import { client, getClient } from './client'

type TokenBalance = {
  symbol: string
  amount: string
}

function formatAmount(value: string) {
  return Number(value).toLocaleString('en-US', { maximumFractionDigits: 4 })
}

function App() {
  const [address, setAddress] = useState('')
  const [chainIndex, setChainIndex] = useState(0)
  const [balance, setBalance] = useState('')
  const [tokenBalances, setTokenBalances] = useState<TokenBalance[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const selected = CHAINS[chainIndex]
  const nativeCurrency = selected.chain.nativeCurrency

  function changeChain(index: number) {
    setChainIndex(index)
    setBalance('')
    setTokenBalances([])
    setError('')
  }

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

      const chainClient = getClient(selected.chain)

      const raw = await chainClient.getBalance({ address: target })
      setBalance(formatUnits(raw, nativeCurrency.decimals))

      const results = await Promise.all(
        selected.tokens.map(async (token) => {
          const tokenRaw = await chainClient.readContract({
            address: token.address,
            abi: erc20Abi,
            functionName: 'balanceOf',
            args: [target],
          })
          return { symbol: token.symbol, amount: formatUnits(tokenRaw, token.decimals) }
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
        <select value={chainIndex} onChange={(e) => changeChain(Number(e.target.value))}>
          {CHAINS.map((c, index) => (
            <option key={c.name} value={index}>
              {c.name}
            </option>
          ))}
        </select>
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
          <p className="eth">
            {formatAmount(balance)} {nativeCurrency.symbol}
          </p>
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
import { useState } from 'react'
import { erc20Abi, formatEther, formatUnits, isAddress } from 'viem'
import { client } from './client'
import { normalize } from 'viem/ens'

const USDC_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'

function App() {
  const [address, setAddress] = useState('')
  const [balance, setBalance] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [usdcBalance, setUsdcBalance] = useState('')

  async function checkBalance() {
    setError('')
    setBalance('')
    setUsdcBalance('')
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
      const usdc = await client.readContract({
        address: USDC_ADDRESS,
        abi: erc20Abi,
        functionName: 'balanceOf',
        args: [target],
      })
      setUsdcBalance(formatUnits(usdc, 6))
    } catch {
      setError('Could not fetch the balance. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Wallet Tracker</h1>
      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="0x... or name.eth"
      />
      <button onClick={checkBalance} disabled={loading}>
        {loading ? 'Loading...' : 'Check balance'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {balance && <p>{balance} ETH</p>}
      {usdcBalance && <p>{usdcBalance} USDC</p>}
    </div>
  )
}

export default App
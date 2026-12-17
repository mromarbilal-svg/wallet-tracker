import { useState } from 'react'
import { formatEther, isAddress } from 'viem'
import { client } from './client'
import { normalize } from 'viem/ens'

function App() {
  const [address, setAddress] = useState('')
  const [balance, setBalance] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function checkBalance() {
    setError('')
    setBalance('')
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
    </div>
  )
}

export default App
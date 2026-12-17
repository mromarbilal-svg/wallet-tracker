import { useState } from 'react'
import { formatEther, isAddress } from 'viem'
import { client } from './client'

function App() {
  const [address, setAddress] = useState('')
  const [balance, setBalance] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function checkBalance() {
    setError('')
    setBalance('')

    if (!isAddress(address)) {
      setError('That is not a valid Ethereum address')
      return
    }

    setLoading(true)
    try {
      const wei = await client.getBalance({ address: address })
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
        placeholder="0x..."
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
import { useState } from 'react'
import { formatEther, isAddress } from 'viem'
import { client } from './client'

function App() {
  const [address, setAddress] = useState('')
  const [balance, setBalance] = useState('')


  async function checkBalance() {
    if (!isAddress(address)) {
      alert('That is not a valid Ethereum address')
      return
    }

    const wei = await client.getBalance({
      address: address,
    })

    setBalance(formatEther(wei))

  }

  return (
    <div>
      <h1>Wallet Tracker</h1>
      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="0x..."
      />
      <button onClick={checkBalance}>Check balance</button>
      <p>{balance} ETH</p>
    </div>
  )
}

export default App
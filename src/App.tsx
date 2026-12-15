import { useState } from 'react'
import { formatEther } from 'viem'
import { client } from './client'

function App() {
  const [balance, setBalance] = useState('')

  async function checkBalance() {
    const wei = await client.getBalance({
      address: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
    })
    setBalance(formatEther(wei))
  }

  return (
    <div>
      <h1>Wallet Tracker</h1>
      <button onClick={checkBalance}>Check balance</button>
      <p>{balance} ETH</p>
    </div>
  )
}

export default App
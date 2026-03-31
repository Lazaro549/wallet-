import { useState, useCallback } from 'react'
import { BrowserProvider, formatEther } from 'ethers'

export function useEthereum() {
  const [account, setAccount] = useState(null)
  const [balance, setBalance] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const connect = useCallback(async () => {
    if (!window.ethereum) return setError('MetaMask not installed')
    setLoading(true)
    setError(null)
    try {
      const provider = new BrowserProvider(window.ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      const address = accounts[0]
      const bal = await provider.getBalance(address)
      setAccount(address)
      setBalance(parseFloat(formatEther(bal)).toFixed(4))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const disconnect = useCallback(() => {
    setAccount(null)
    setBalance(null)
  }, [])

  return { account, balance, error, loading, connect, disconnect }
}

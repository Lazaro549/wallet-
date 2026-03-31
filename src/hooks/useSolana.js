import { useState, useCallback } from 'react'
import { Connection, PublicKey, LAMPORTS_PER_SOL, clusterApiUrl } from '@solana/web3.js'

const connection = new Connection(clusterApiUrl('mainnet-beta'), 'confirmed')

export function useSolana() {
  const [account, setAccount] = useState(null)
  const [balance, setBalance] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const connect = useCallback(async () => {
    if (!window.solana?.isPhantom) return setError('Phantom not installed')
    setLoading(true)
    setError(null)
    try {
      const resp = await window.solana.connect()
      const pubkey = new PublicKey(resp.publicKey.toString())
      const lamports = await connection.getBalance(pubkey)
      setAccount(pubkey.toString())
      setBalance((lamports / LAMPORTS_PER_SOL).toFixed(4))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const disconnect = useCallback(async () => {
    await window.solana?.disconnect()
    setAccount(null)
    setBalance(null)
  }, [])

  return { account, balance, error, loading, connect, disconnect }
}

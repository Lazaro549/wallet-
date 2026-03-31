import { useState } from 'react'
import { BrowserProvider, parseEther, isAddress } from 'ethers'
import { Connection, PublicKey, SystemProgram, Transaction, LAMPORTS_PER_SOL, clusterApiUrl } from '@solana/web3.js'

export default function SendModal({ onClose, address, network }) {
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [txHash, setTxHash] = useState('')
  const [error, setError] = useState('')

  const handleSend = async () => {
    setStatus('loading')
    setError('')
    try {
      if (network === 'Ethereum') {
        if (!isAddress(to)) throw new Error('Invalid Ethereum address')
        const provider = new BrowserProvider(window.ethereum)
        const signer = await provider.getSigner()
        const tx = await signer.sendTransaction({ to, value: parseEther(amount) })
        setTxHash(tx.hash)
      } else {
        const connection = new Connection(clusterApiUrl('mainnet-beta'), 'confirmed')
        const fromPubkey = new PublicKey(address)
        const toPubkey = new PublicKey(to)
        const tx = new Transaction().add(
          SystemProgram.transfer({
            fromPubkey,
            toPubkey,
            lamports: parseFloat(amount) * LAMPORTS_PER_SOL,
          })
        )
        const { blockhash } = await connection.getLatestBlockhash()
        tx.recentBlockhash = blockhash
        tx.feePayer = fromPubkey
        const signed = await window.solana.signAndSendTransaction(tx)
        setTxHash(signed.signature)
      }
      setStatus('success')
    } catch (e) {
      setError(e.message)
      setStatus('error')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-end justify-center z-50" onClick={onClose}>
      <div className="bg-surface-card w-full max-w-sm rounded-t-2xl p-6 border-t border-gray-800" onClick={e => e.stopPropagation()}>
        {status === 'success' ? (
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-3xl">✓</div>
            <p className="text-white font-semibold text-lg">Sent!</p>
            <p className="text-gray-400 text-xs text-center break-all">Tx: {txHash}</p>
            <button onClick={onClose} className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-xl transition">Close</button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold text-lg">Send {network === 'Ethereum' ? 'ETH' : 'SOL'}</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
            </div>
            <div className="flex flex-col gap-3">
              <input
                placeholder="Destination address"
                value={to}
                onChange={e => setTo(e.target.value)}
                className="w-full bg-surface-input border border-primary/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition text-sm"
              />
              <input
                placeholder={`Amount (e.g. 0.01 ${network === 'Ethereum' ? 'ETH' : 'SOL'})`}
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full bg-surface-input border border-primary/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition text-sm"
              />
              {error && <p className="text-red-400 text-xs">{error}</p>}
              <button
                onClick={handleSend}
                disabled={!to || !amount || status === 'loading'}
                className="w-full bg-primary hover:bg-primary-dark disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition mt-2"
              >
                {status === 'loading' ? 'Sending...' : 'Confirm Send'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'

export default function ReceiveModal({ onClose, address }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-end justify-center z-50" onClick={onClose}>
      <div className="bg-surface-card w-full max-w-sm rounded-t-2xl p-6 border-t border-gray-800" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white font-semibold text-lg">Receive</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
        </div>
        <div className="flex flex-col items-center gap-4">
          {/* QR simulado */}
          <div className="w-44 h-44 bg-white rounded-xl p-3 grid grid-cols-7 gap-0.5">
            {Array.from({ length: 49 }).map((_, i) => (
              <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`} />
            ))}
          </div>
          <p className="text-gray-400 text-xs text-center">Scan to receive any token</p>
          <div className="w-full bg-surface-input rounded-xl px-4 py-3 flex items-center justify-between border border-primary/20">
            <span className="text-white text-sm font-mono">{address}</span>
            <button onClick={copy} className="text-primary text-sm ml-2 hover:text-primary-light transition">
              {copied ? '✓' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

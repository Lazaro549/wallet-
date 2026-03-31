import { useState } from 'react'
import Tokens from './Tokens'
import Activity from './Activity'
import SendModal from './SendModal'
import ReceiveModal from './ReceiveModal'

function shortAddress(addr) {
  return addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : ''
}

export default function Dashboard({ eth, sol, onLock }) {
  const [tab, setTab] = useState('tokens')
  const [showSend, setShowSend] = useState(false)
  const [showReceive, setShowReceive] = useState(false)

  const activeAddress = eth.account || sol.account
  const network = eth.account ? 'Ethereum' : 'Solana'
  const networkColor = eth.account ? '#627EEA' : '#9945FF'

  return (
    <div className="min-h-screen bg-surface flex flex-col max-w-sm mx-auto relative">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold">L</div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-white font-semibold text-sm">Lazaro</p>
              <span className="text-xs px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: networkColor + '22', color: networkColor }}>
                {network}
              </span>
            </div>
            <p className="text-gray-400 text-xs">{shortAddress(activeAddress)}</p>
          </div>
        </div>
        <button onClick={onLock} className="text-gray-400 hover:text-white transition text-xs border border-gray-700 rounded-lg px-3 py-1">
          🔒 Disconnect
        </button>
      </div>

      {/* Balance */}
      <div className="flex flex-col items-center py-8 gap-3">
        {eth.account && (
          <div className="flex flex-col items-center">
            <p className="text-gray-400 text-xs mb-0.5">ETH Balance</p>
            <p className="text-3xl font-bold text-white">{eth.balance ?? '...'} ETH</p>
          </div>
        )}
        {sol.account && (
          <div className="flex flex-col items-center">
            <p className="text-gray-400 text-xs mb-0.5">SOL Balance</p>
            <p className="text-3xl font-bold text-white">{sol.balance ?? '...'} SOL</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-6 px-5 mb-6">
        {[
          { label: 'Send', icon: '↑', action: () => setShowSend(true) },
          { label: 'Receive', icon: '↓', action: () => setShowReceive(true) },
          { label: 'Swap', icon: '⇄', action: () => {} },
        ].map(({ label, icon, action }) => (
          <button key={label} onClick={action} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-full bg-surface-card border border-primary/20 flex items-center justify-center text-xl text-primary hover:bg-primary/10 transition">
              {icon}
            </div>
            <span className="text-xs text-gray-400">{label}</span>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-800 px-5 mb-4">
        {['tokens', 'activity'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 text-sm font-medium capitalize transition ${tab === t ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {tab === 'tokens' ? <Tokens eth={eth} sol={sol} /> : <Activity />}
      </div>

      {showSend && <SendModal onClose={() => setShowSend(false)} address={activeAddress} network={network} />}
      {showReceive && <ReceiveModal onClose={() => setShowReceive(false)} address={activeAddress} />}
    </div>
  )
}

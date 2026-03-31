const txs = [
  { type: 'Received', token: 'ETH', amount: '+0.5 ETH', value: '$1,250.00', date: 'Today, 10:32', icon: '↓' },
  { type: 'Sent', token: 'USDC', amount: '-100 USDC', value: '$100.00', date: 'Yesterday, 18:15', icon: '↑' },
  { type: 'Swap', token: 'SOL→ETH', amount: '2 SOL', value: '$200.00', date: 'Mar 28, 09:00', icon: '⇄' },
  { type: 'Received', token: 'SOL', amount: '+5 SOL', value: '$500.00', date: 'Mar 25, 14:20', icon: '↓' },
]

export default function Activity() {
  return (
    <div className="flex flex-col gap-3">
      {txs.map((tx, i) => (
        <div key={i} className="flex items-center justify-between bg-surface-card rounded-xl px-4 py-3 border border-gray-800">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${tx.type === 'Received' ? 'bg-primary/10 text-primary' : tx.type === 'Sent' ? 'bg-red-500/10 text-red-400' : 'bg-purple-500/10 text-purple-400'}`}>
              {tx.icon}
            </div>
            <div>
              <p className="text-white text-sm font-medium">{tx.type}</p>
              <p className="text-gray-400 text-xs">{tx.date}</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-sm font-medium ${tx.type === 'Received' ? 'text-primary' : tx.type === 'Sent' ? 'text-red-400' : 'text-white'}`}>{tx.amount}</p>
            <p className="text-gray-400 text-xs">{tx.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

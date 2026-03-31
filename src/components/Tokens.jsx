export default function Tokens({ eth, sol }) {
  const tokens = [
    eth.account && {
      symbol: 'ETH', name: 'Ethereum',
      balance: eth.balance ?? '...', color: '#627EEA',
    },
    sol.account && {
      symbol: 'SOL', name: 'Solana',
      balance: sol.balance ?? '...', color: '#9945FF',
    },
  ].filter(Boolean)

  if (!tokens.length) return <p className="text-gray-500 text-sm text-center mt-4">No tokens found</p>

  return (
    <div className="flex flex-col gap-3">
      {tokens.map(t => (
        <div key={t.symbol} className="flex items-center justify-between bg-surface-card rounded-xl px-4 py-3 border border-gray-800 hover:border-primary/30 transition cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: t.color + '33', border: `1px solid ${t.color}55` }}>
              {t.symbol.slice(0, 2)}
            </div>
            <div>
              <p className="text-white font-medium text-sm">{t.name}</p>
              <p className="text-gray-400 text-xs">{t.balance} {t.symbol}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white text-sm font-medium">{t.balance} {t.symbol}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

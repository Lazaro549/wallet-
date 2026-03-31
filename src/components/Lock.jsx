const metamaskLogo = 'https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg'
const phantomLogo = 'https://www.phantom.com/favicon.ico'

export default function Lock({ onConnectEth, onConnectSol, ethLoading, solLoading, ethError, solError }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface px-6">
      <div className="mb-10 flex flex-col items-center gap-3">
        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
          <span className="text-3xl font-bold text-white">L</span>
        </div>
        <h1 className="text-2xl font-bold text-white">Lazaro Wallet</h1>
        <p className="text-sm text-gray-400">Connect your wallet to continue</p>
      </div>

      <div className="w-full max-w-xs flex flex-col gap-3">
        <button
          onClick={onConnectEth}
          disabled={ethLoading}
          className="w-full flex items-center gap-3 bg-surface-card border border-primary/20 hover:border-primary/60 text-white font-semibold py-3 px-5 rounded-xl transition disabled:opacity-50"
        >
          <img src={metamaskLogo} className="w-7 h-7" alt="MetaMask" />
          {ethLoading ? 'Connecting...' : 'Connect MetaMask'}
        </button>

        <button
          onClick={onConnectSol}
          disabled={solLoading}
          className="w-full flex items-center gap-3 bg-surface-card border border-primary/20 hover:border-primary/60 text-white font-semibold py-3 px-5 rounded-xl transition disabled:opacity-50"
        >
          <img src={phantomLogo} className="w-7 h-7 rounded-full" alt="Phantom" />
          {solLoading ? 'Connecting...' : 'Connect Phantom'}
        </button>

        {(ethError || solError) && (
          <p className="text-red-400 text-xs text-center mt-1">{ethError || solError}</p>
        )}
      </div>
    </div>
  )
}

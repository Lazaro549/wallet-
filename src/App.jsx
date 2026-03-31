import { useEthereum } from './hooks/useEthereum'
import { useSolana } from './hooks/useSolana'
import Lock from './components/Lock'
import Dashboard from './components/Dashboard'

export default function App() {
  const eth = useEthereum()
  const sol = useSolana()

  const connected = eth.account || sol.account

  const handleDisconnect = () => {
    eth.disconnect()
    sol.disconnect()
  }

  if (!connected) {
    return (
      <Lock
        onConnectEth={eth.connect}
        onConnectSol={sol.connect}
        ethLoading={eth.loading}
        solLoading={sol.loading}
        ethError={eth.error}
        solError={sol.error}
      />
    )
  }

  return (
    <Dashboard
      eth={eth}
      sol={sol}
      onLock={handleDisconnect}
    />
  )
}

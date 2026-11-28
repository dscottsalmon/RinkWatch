
import { useEffect, useState } from "react"
import PlayerTable from "./components/PlayerTable"
import SearchBar from "./components/SearchBar"
import { fetchPlayer } from "./api/nhl"
import type { Player } from "./types/player"
import "./App.css"

function App() {
  const [players, setPlayers] = useState<Player[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadPlayers() {
      try {
        const mcdavid = await fetchPlayer(8478402)
        setPlayers([mcdavid])
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unknown error"
        )
      } finally {
        setLoading(false)
      }
    }

    loadPlayers()
  }, [])

  const filteredPlayers = players.filter((player) =>
    player.name.toLowerCase().includes(search.toLowerCase())
  )

  function removePlayer(id: number) {
    setPlayers((current) =>
      current.filter((player) => player.id !== id)
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>RinkWatch</h1>
        <p>Your personal hockey prospect tracker</p>
      </header>

      <main>
        <section className="dashboard-header">
          <h2>Followed Players</h2>
          <span>{players.length} players</span>
        </section>

        <SearchBar value={search} onChange={setSearch} />

        {loading && <p>Loading NHL player data...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && (
          <PlayerTable
            players={filteredPlayers}
            onRemove={removePlayer}
          />
        )}
      </main>
    </div>
  )
}

export default App

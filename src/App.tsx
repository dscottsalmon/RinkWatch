
import { useState } from 'react'
import PlayerTable from './components/PlayerTable'
import SearchBar from './components/SearchBar'
import { samplePlayers } from './data/samplePlayers'
import type { Player } from './types/player'
import './App.css'

function App() {
  const [players, setPlayers] = useState<Player[]>(samplePlayers)
  const [search, setSearch] = useState('')

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(search.toLowerCase())
  )

  function removePlayer(id: number) {
    setPlayers(current =>
      current.filter(player => player.id !== id)
    )
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>RinkWatch</h1>
          <p>Your personal hockey player tracker</p>
        </div>

        <span className="player-count">
          {players.length} followed players
        </span>
      </header>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <PlayerTable
        players={filteredPlayers}
        onRemove={removePlayer}
      />
    </main>
  )
}

export default App

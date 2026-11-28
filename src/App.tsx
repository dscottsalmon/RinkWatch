
import { useState } from 'react'
import './App.css'

type Player = {
  id: number
  name: string
  team: string
  league: string
  position: string
  gamesPlayed: number
  goals: number
  assists: number
}

const samplePlayers: Player[] = [
  {
    id: 1,
    name: 'Sample Forward',
    team: 'Calgary Flames',
    league: 'NHL',
    position: 'C',
    gamesPlayed: 25,
    goals: 12,
    assists: 15,
  },
  {
    id: 2,
    name: 'Sample Prospect',
    team: 'Calgary Wranglers',
    league: 'AHL',
    position: 'LW',
    gamesPlayed: 22,
    goals: 8,
    assists: 14,
  },
]

function App() {
  const [players, setPlayers] = useState<Player[]>(samplePlayers)
  const [search, setSearch] = useState('')

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(search.toLowerCase())
  )

  function removePlayer(id: number) {
    setPlayers(current => current.filter(player => player.id !== id))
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

      <section className="toolbar">
        <input
          type="search"
          placeholder="Filter followed players..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
      </section>

      <section className="table-container">
        <table>
          <thead>
            <tr>
              <th>Player</th>
              <th>Team</th>
              <th>League</th>
              <th>Pos</th>
              <th>GP</th>
              <th>G</th>
              <th>A</th>
              <th>PTS</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredPlayers.map(player => (
              <tr key={player.id}>
                <td className="player-name">{player.name}</td>
                <td>{player.team}</td>
                <td>{player.league}</td>
                <td>{player.position}</td>
                <td>{player.gamesPlayed}</td>
                <td>{player.goals}</td>
                <td>{player.assists}</td>
                <td className="points">
                  {player.goals + player.assists}
                </td>
                <td>
                  <button
                    className="remove-button"
                    onClick={() => removePlayer(player.id)}
                    aria-label={`Remove ${player.name}`}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPlayers.length === 0 && (
          <p className="empty-state">No matching players found.</p>
        )}
      </section>
    </main>
  )
}

export default App

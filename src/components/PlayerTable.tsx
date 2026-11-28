
import type { Player } from '../types/player'
import PlayerRow from './PlayerRow'

type PlayerTableProps = {
  players: Player[]
  onRemove: (id: number) => void
}

function PlayerTable({ players, onRemove }: PlayerTableProps) {
  return (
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
          {players.map(player => (
            <PlayerRow
              key={player.id}
              player={player}
              onRemove={onRemove}
            />
          ))}
        </tbody>
      </table>

      {players.length === 0 && (
        <p className="empty-state">No matching players found.</p>
      )}
    </section>
  )
}

export default PlayerTable

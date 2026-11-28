
import type { Player } from "../types/player"

type PlayerRowProps = {
  player: Player
  onRemove: (id: number) => void
}

export default function PlayerRow({
  player,
  onRemove,
}: PlayerRowProps) {
  const stats = player.seasonStats[0]

  return (
    <tr>
      <td>
        <div className="player-name-cell">
          {player.headshot && (
            <img
              src={player.headshot}
              alt=""
              className="player-headshot"
            />
          )}
          <span>{player.name}</span>
        </div>
      </td>

      <td>{stats?.team ?? player.currentTeam ?? "—"}</td>
      <td>{stats?.league ?? "—"}</td>
      <td>{player.position}</td>
      <td>{stats?.gamesPlayed ?? "—"}</td>
      <td>{stats?.goals ?? "—"}</td>
      <td>{stats?.assists ?? "—"}</td>
      <td>{stats?.points ?? "—"}</td>

      <td>
        <button onClick={() => onRemove(player.id)}>
          Remove
        </button>
      </td>
    </tr>
  )
}

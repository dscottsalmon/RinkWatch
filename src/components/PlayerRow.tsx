
import type { Player } from '../types/player'

type PlayerRowProps = {
  player: Player
  onRemove: (id: number) => void
}

function PlayerRow({ player, onRemove }: PlayerRowProps) {
  return (
    <tr>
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
          onClick={() => onRemove(player.id)}
          aria-label={`Remove ${player.name}`}
        >
          Remove
        </button>
      </td>
    </tr>
  )
}

export default PlayerRow


import type { Player, SeasonStats } from "../types/player"

const API_BASE = "http://127.0.0.1:8000"

type NHLSeasonRecord = {
  season: number
  leagueAbbrev: string
  teamName?: {
    default: string
  }
  gameTypeId: number
  gamesPlayed?: number
  goals?: number
  assists?: number
  points?: number
}

type PlayerResponse = {
  id: number
  name: string
  position: string
  birthCountry: string | null
  birthDate: string | null
  headshot: string | null
  teamLogo: string | null
  currentTeam: string | null
  seasonStats: NHLSeasonRecord[]
}

export async function fetchPlayer(playerId: number): Promise<Player> {
  const response = await fetch(`${API_BASE}/players/${playerId}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch player: ${response.status}`)
  }

  const data: PlayerResponse = await response.json()

  const seasonStats: SeasonStats[] = data.seasonStats.map((record) => ({
    season: record.season,
    league: record.leagueAbbrev,
    team: record.teamName?.default ?? "Unknown",
    gamesPlayed: record.gamesPlayed ?? 0,
    goals: record.goals ?? 0,
    assists: record.assists ?? 0,
    points: record.points ?? 0,
  }))

  return {
    id: data.id,
    name: data.name,
    position: data.position,
    birthCountry: data.birthCountry,
    birthDate: data.birthDate,
    headshot: data.headshot,
    teamLogo: data.teamLogo,
    currentTeam: data.currentTeam,
    seasonStats,
  }
}

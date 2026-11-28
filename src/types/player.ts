
export type SeasonStats = {
  season: number
  league: string
  team: string
  gamesPlayed: number
  goals: number
  assists: number
  points: number
}

export type Player = {
  id: number
  name: string
  position: string
  birthCountry: string | null
  birthDate: string | null
  headshot: string | null
  teamLogo: string | null
  currentTeam: string | null
  seasonStats: SeasonStats[]
}

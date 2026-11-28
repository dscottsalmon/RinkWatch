
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="RinkWatch API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)

NHL_API = "https://api-web.nhle.com/v1"

HEADERS = {
    "User-Agent": "RinkWatch/0.1 (personal hockey statistics project)",
    "Accept": "application/json",
}


@app.get("/")
def home():
    return {"message": "Welcome to the RinkWatch API!"}


@app.get("/players/{player_id}")
async def get_player(player_id: int):
    url = f"{NHL_API}/player/{player_id}/landing"

    try:
        async with httpx.AsyncClient(
            headers=HEADERS,
            timeout=15.0,
        ) as client:
            response = await client.get(url)
            response.raise_for_status()

        data = response.json()

    except httpx.HTTPStatusError as error:
        if error.response.status_code == 404:
            raise HTTPException(
                status_code=404,
                detail="Player not found",
            ) from error

        raise HTTPException(
            status_code=502,
            detail="NHL API returned an error",
        ) from error

    except (httpx.RequestError, ValueError) as error:
        raise HTTPException(
            status_code=502,
            detail="Unable to retrieve NHL player data",
        ) from error

    current_season = data.get("featuredStats", {}).get("season")

    season_stats = [
        record
        for record in data.get("seasonTotals", [])
        if record.get("season") == current_season
        and record.get("gameTypeId") == 2
    ]

    return {
        "id": data["playerId"],
        "name": (
            f"{data['firstName']['default']} "
            f"{data['lastName']['default']}"
        ),
        "position": data.get("position"),
        "birthCountry": data.get("birthCountry"),
        "birthDate": data.get("birthDate"),
        "headshot": data.get("headshot"),
        "teamLogo": data.get("teamLogo"),
        "currentTeam": data.get("currentTeamAbbrev"),
        "season": current_season,
        "seasonStats": season_stats,
    }

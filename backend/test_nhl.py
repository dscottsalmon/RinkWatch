
import json
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

PLAYER_ID = 8478402

url = f"https://api-web.nhle.com/v1/player/{PLAYER_ID}/landing"

request = Request(
    url,
    headers={
        "User-Agent": "RinkWatch/0.1 (personal hockey statistics project)",
        "Accept": "application/json",
    },
)

try:
    with urlopen(request, timeout=15) as response:
        player = json.load(response)

    print("Player ID:", player["playerId"])
    print("First name:", player["firstName"]["default"])
    print("Last name:", player["lastName"]["default"])
    print("Position:", player["position"])
    print("Country:", player["birthCountry"])
    print("Team:", player.get("currentTeamAbbrev", "N/A"))

    print("\nAvailable data fields:")
    for key in player:
        print(" -", key)

except HTTPError as error:
    print(f"HTTP error: {error.code} {error.reason}")

except URLError as error:
    print(f"Connection error: {error.reason}")


if "player" in locals():
    print("\n=== FEATURED STATS ===")
    print(json.dumps(player.get("featuredStats"), indent=2))

    print("\n=== SEASON TOTALS (FIRST 3) ===")
    print(json.dumps(player.get("seasonTotals", [])[:3], indent=2))


print("\n=== CURRENT SEASON RECORDS ===")

current_season = player["featuredStats"]["season"]

for record in player.get("seasonTotals", []):
    if record.get("season") == current_season:
        print(json.dumps(record, indent=2))

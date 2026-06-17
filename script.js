const API_KEY = "1"; // replace with your real key

// Bangladesh teams (IDs in TheSportsDB)
const CRICKET_TEAM_ID = "133613"; // Bangladesh Cricket
const FOOTBALL_TEAM_ID = "134777"; // Bangladesh Football

async function fetchLastMatch(teamId, elementId) {
  const url = `https://www.thesportsdb.com/api/v1/json/${API_KEY}/eventslast.php?id=${teamId}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    const match = data.results?.[0];

    if (!match) {
      document.getElementById(elementId).innerHTML = "No data found";
      return;
    }

    document.getElementById(elementId).innerHTML = `
      <div class="box">
        <p><strong>Match:</strong> ${match.strEvent}</p>
        <p><strong>Date:</strong> ${match.dateEvent}</p>
        <p><strong>Score:</strong> ${match.intHomeScore} - ${match.intAwayScore}</p>
        <p><strong>Result:</strong> ${match.strResult || "N/A"}</p>
      </div>
    `;

  } catch (err) {
    document.getElementById(elementId).innerHTML =
      "<span class='loading'>Failed to load data</span>";
    console.error(err);
  }
}

function loadData() {
  fetchLastMatch(CRICKET_TEAM_ID, "cricket");
  fetchLastMatch(FOOTBALL_TEAM_ID, "football");
}

loadData();

// auto refresh every 60 seconds
setInterval(loadData, 60000);
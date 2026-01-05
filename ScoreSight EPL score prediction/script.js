function showTab(tab) {
    document.getElementById("match").style.display = "none";
    document.getElementById("player").style.display = "none";
    document.getElementById(tab).style.display = "block";
}

// Match Prediction (Rule-Based)
function predictMatch() {
    let home = parseInt(document.getElementById("homeWins").value);
    let away = parseInt(document.getElementById("awayWins").value);

    let result = "";

    if (home > away) result = "🏆 Home Team Wins";
    else if (away > home) result = "🏆 Away Team Wins";
    else result = "🤝 Draw";

    document.getElementById("matchResult").innerText = result;
}

// Player Prediction (Simple Formula)
function predictPlayer() {
    let apps = parseInt(document.getElementById("apps").value);
    let shots = parseInt(document.getElementById("shots").value);
    let assists = parseInt(document.getElementById("assists").value);

    let goals = (shots * 0.15 + assists * 0.4) / (apps || 1);
    goals = goals.toFixed(2);

    document.getElementById("playerResult").innerText =
        "⚽ Predicted Goals: " + goals;
}

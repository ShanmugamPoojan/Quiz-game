import { useState } from "react";
import playersData from "../data/playerList.json";
import ScoreBoard from "./ScoreBoard";

function PlayerSetup({ setPlayers }) {
  const [name, setName] = useState("");
  const [playerList, setPlayerList] = useState(playersData);

  const addPlayer = () => {
    if (!name.trim()) return;

    if (
      playerList.some(
        (p) => p.name.toLowerCase() === name.trim().toLowerCase()
      )
    ) {
      alert("Player already exists");
      return;
    }

    setPlayerList([
      ...playerList,
      {
        name: name.trim(),
        score: 0,
      },
    ]);

    setName("");
  };

  const removePlayer = (index) => {
    const updated = playerList.filter((_, i) => i !== index);
    setPlayerList (updated);
  };

  return (
    <div className="setup-card">
      <h1>Quiz Arena</h1>
      <p>Add players and begin the game</p>

      {playerList.length > 0 && (
        <button
          className="start-btn"
          onClick={() => setPlayers(playerList)}
        >
          Start Quiz
        </button>
      )}
      <div className="input-row">
        <input
          value={name}
          placeholder="Enter player name"
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addPlayer()}
        />
        <button onClick={addPlayer}>Add</button>
      </div>

      <ScoreBoard players={playerList} updateScore={() => { }} removePlayer={removePlayer} />
    </div>
  );
}

export default PlayerSetup;
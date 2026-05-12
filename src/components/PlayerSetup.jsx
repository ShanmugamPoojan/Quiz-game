import { useState } from "react";
import ScoreBoard from "./ScoreBoard";
import players from "../data/playerList";

function PlayerSetup({ setPlayers }) {
  const [name, setName] = useState("");
  const [playerList, setPlayerList] = useState(players);

  const addPlayer = () => {
    if (name.trim()) {
      setPlayerList([...playerList, { name, score: 0 }]);
      setName("");
    }
  };

  return (
    <>
      {playerList.length > 0 && (
        <button onClick={() => setPlayers(playerList)}>
          Start Quiz
        </button>
      )}
      <div className="setup">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add player"
        />
        <button onClick={addPlayer}>Add</button>
      </div>
      <ScoreBoard players={playerList} />
    </>
  );
}

export default PlayerSetup;
import { useState } from "react";
import PlayerSetup from "./components/PlayerSetup";
import QuizGame from "./components/QuizGame";
import ScoreBoard from "./components/ScoreBoard";
import "./App.css";

function App() {
  const [players, setPlayers] = useState([]);

  return (
    <div className="app">
      <div className="title">
        <span>Welcome to quiz world</span>
      </div>
      <div className="game">
        {players.length === 0 ? (
          <PlayerSetup setPlayers={setPlayers} />
        ) : (
          <QuizGame players={players} />
        )}
      </div>
      {/* <ScoreBoard players={players}></ScoreBoard> */}
    </div>
  );
}

export default App;
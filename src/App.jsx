import { useState } from "react";
import PlayerSetup from "./components/PlayerSetup";
import QuizGame from "./components/QuizGame";
import "./App.css";

function App() {
  const [players, setPlayers] = useState([]);

  return (
    <div className="app">
      {players.length === 0 ? (
        <PlayerSetup setPlayers={setPlayers} />
      ) : (
        <QuizGame players={players} />
      )}
    </div>
  );
}

export default App;
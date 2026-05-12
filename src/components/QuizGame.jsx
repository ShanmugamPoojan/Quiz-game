import { useEffect, useState } from "react";
import questions from "../data/questions.json";
import QuestionCard from "./QuestionCard";
import ScoreBoard from "./ScoreBoard";

function QuizGame({ players }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [timer, setTimer] = useState(20);
  const [passCount, setPassCount] = useState(0);
  const [playerState, setPlayerState] = useState(players);
  const [timeUp, setTimeUp] = useState(false);

  // TIMER
  useEffect(() => {
    if (timer === 0) {
      setTimeUp(true);
      return;
    }

    if (timeUp) return;

    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, timeUp]);

  // NEXT QUESTION (ONLY ON ACTION)
  const nextQuestion = () => {
    setTimer(2000);
    setPassCount(0);
    setTimeUp(false);

    setCurrentPlayer((prev) => (prev + 1) % playerState.length);
    setCurrentQ((prev) => prev + 1);
  };

  const handleAnswer = (selected) => {
    if (timeUp) return;

    const correct = questions[currentQ].answer;
    let updated = [...playerState];

    if (selected === correct) {
      const points = passCount === 0 ? 1 : 0.5;
      updated[currentPlayer].score += points;
    }

    setPlayerState(updated);
    nextQuestion();
  };

  const handlePass = () => {
    if (timeUp) return;
    if (passCount >= 1) return;

    setPassCount(passCount + 1);
    setCurrentPlayer((prev) => (prev + 1) % playerState.length);
  };

  const handleSkipAfterTimeout = () => {
    nextQuestion();
  };

  if (currentQ >= questions.length) {
    return <>
      <h2>Game Over</h2>
      <button onClick={() => window.location.reload()}>Play Again</button>
      <ScoreBoard players={playerState} />
    </>
  }

  return (
    <>
      <div className="quiz">

        {/* TURN DISPLAY */}
        <h2>Turn: {playerState[currentPlayer].name}</h2>
        <h3>Time Left: {timer}s</h3>

        <QuestionCard
          question={questions[currentQ]}
          onAnswer={handleAnswer}
        />

        <button onClick={handlePass} disabled={timeUp}>
          Pass
        </button>

        {/* TIME UP POPUP */}
        {timeUp && (
          <div className="popup">
            <div>
              <h2>⏰ Time's Up!</h2>
              <button onClick={handleSkipAfterTimeout}>
                Next Question
              </button>
            </div>
          </div>
        )}
      </div>
      <ScoreBoard players={playerState} />
    </>
  );
}

export default QuizGame;
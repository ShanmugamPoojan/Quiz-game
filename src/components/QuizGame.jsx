import { useEffect, useState } from "react";
import questions from "../data/questions.json";
import QuestionCard from "./QuestionCard";
import ScoreBoard from "./ScoreBoard";

function QuizGame({ players }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [timer, setTimer] = useState(20);
  const [playerState, setPlayerState] = useState(players);

  const [answers, setAnswers] = useState({});
  const [showAnswer, setShowAnswer] = useState(false);

  const question = questions[currentQ];

  useEffect(() => {
    if (showAnswer) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQ, showAnswer]);

  const handleAnswer = (selected) => {
    if (answers[currentQ]) return;

    const isCorrect = selected === question.answer;

    const updatedPlayers = [...playerState];

    if (isCorrect) {
      updatedPlayers[currentPlayer].score += 1;
    }

    setPlayerState(updatedPlayers);

    setAnswers({
      ...answers,
      [currentQ]: {
        selected,
        correct: isCorrect,
      },
    });

    setShowAnswer(true);
  };

  const nextQuestion = () => {
    if (currentQ >= questions.length - 1) return;

    setCurrentQ(currentQ + 1);
    setCurrentPlayer((prev) => (prev + 1) % playerState.length);
    setTimer(20);
    setShowAnswer(!!answers[currentQ + 1]);
  };

  const prevQuestion = () => {
    if (currentQ === 0) return;

    setCurrentQ(currentQ - 1);
    setTimer(20);
    setShowAnswer(true);
  };

  const updateScore = (index, amount) => {
    const updated = [...playerState];
    updated[index].score += amount;
    setPlayerState(updated);
  };

  const removePlayer = (index) => {
    const updated = playerState.filter((_, i) => i !== index);
    setPlayerState(updated);
  };

  if (currentQ >= questions.length) {
    const winner = [...playerState].sort(
      (a, b) => b.score - a.score
    )[0];

    return (
      <div className="game-over">
        <h1>🏆 Winner: {winner.name}</h1>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <div className="top-bar">
          <h2>Turn: {playerState[currentPlayer]?.name}</h2>
          <h3>
            Question {currentQ + 1}/{questions.length}
          </h3>
        </div>

        <div
          className="timer-bar"
          style={{ width: `${timer * 5}%` }}
        ></div>

        <p className="timer">{timer}s</p>

        <QuestionCard
          question={question}
          selectedAnswer={answers[currentQ]?.selected}
          showAnswer={showAnswer}
          onAnswer={handleAnswer}
        />

        {timer === 0 && !showAnswer && (
          <button
            className="answer-btn"
            onClick={() => setShowAnswer(true)}
          >
            Show Answer
          </button>
        )}

        <div className="nav-buttons">
          <button onClick={prevQuestion} disabled={currentQ === 0}>
            Previous
          </button>

          <button
            onClick={nextQuestion}
            disabled={!showAnswer}
          >
            Next
          </button>
        </div>
      </div>
      <ScoreBoard
        players={playerState}
        updateScore={updateScore}
        removePlayer={removePlayer}
      />
    </div>
  );
}

export default QuizGame;
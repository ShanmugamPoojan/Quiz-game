function QuestionCard({
  question,
  onAnswer,
  selectedAnswer,
  showAnswer,
}) {
  return (
    <div>
      <h2>{question.question}</h2>

      <div className="options">
        {question.options.map((opt, i) => {
          let className = "";

          if (showAnswer) {
            if (opt === question.answer) {
              className = "correct";
            } else if (opt === selectedAnswer) {
              className = "wrong";
            }
          }

          return (
            <button
              key={i}
              className={className}
              disabled={showAnswer}
              onClick={() => onAnswer(opt)}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {showAnswer && (
        <div className="explanation">
          <h3>
            {selectedAnswer === question.answer
              ? "✅ Correct"
              : "❌ Wrong"}
          </h3>
          <p>{question.description}</p>
        </div>
      )}
    </div>
  );
}

export default QuestionCard;
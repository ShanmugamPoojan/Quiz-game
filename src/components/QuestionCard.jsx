function QuestionCard({ question, onAnswer }) {
  return (
    <div className="card">
      <h3>{question.question}</h3>

      <div className="options">
        {question.options.map((opt, i) => (
          <button key={i} onClick={() => onAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;
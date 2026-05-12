function ScoreBoard({
  players,
  updateScore,
  removePlayer,
}) {
  return (
    <div className="players">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Player</th>
            <th>Score</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {players.map((p, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{p.name}</td>
              <td>{p.score}</td>
              <td>
                <button
                  onClick={() => updateScore(i, 1)}
                >
                  +1
                </button>

                <button
                  onClick={() => updateScore(i, 0.5)}
                >
                  +0.5
                </button>

                <button
                  onClick={() => removePlayer(i)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ScoreBoard;
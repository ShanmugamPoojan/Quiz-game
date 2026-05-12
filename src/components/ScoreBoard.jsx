function ScoreBoard({ players }) {
  return (
    <div className="players">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Player Name</th>
              <th>Score</th>
              <th></th>
              <th></th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {players.map((p, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{p.name}</td>
                <td>{p.score}</td>
                <td><button>+1</button></td>
                <td><button>+0.5</button></td>
                <td><button>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  );
}

export default ScoreBoard;
function FinishScreen({ points, maxPossiblePoints, highscore, dispatch }) {
  const percantage = (points / maxPossiblePoints) * 100;

  let emoji;
  if (percantage === 100) emoji = "🎖️";
  if (percantage >= 80 && percantage < 100) emoji = "🎉";
  if (percantage >= 50 && percantage < 80) emoji = "😀";
  if (percantage >= 0 && percantage < 50) emoji = "🤔";
  if (percantage === 0) emoji = "🤦‍♂️";
  return (
    <>
      <p className="result">
        <span>{emoji}</span> You score <strong>{points}</strong> out of{" "}
        {maxPossiblePoints} ({Math.ceil(percantage)}%)
      </p>
      <p className="highscore">(HighScore: {highscore} points)</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishScreen;

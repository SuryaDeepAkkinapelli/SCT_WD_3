import React from 'react';
import './ScoreBoard.css';

function ScoreBoard({ scores, mode }) {
  const xLabel = mode === 'cpu' ? 'You' : 'X';
  const oLabel = mode === 'cpu' ? 'CPU' : 'O';

  return (
    <div className="scoreboard">
      <div className="scoreboard__card scoreboard__card--x">
        <span className="scoreboard__label">{xLabel}</span>
        <span className="scoreboard__value">{scores.X}</span>
      </div>
      <div className="scoreboard__card">
        <span className="scoreboard__label scoreboard__label--draw">Draw</span>
        <span className="scoreboard__value">{scores.D}</span>
      </div>
      <div className="scoreboard__card scoreboard__card--o">
        <span className="scoreboard__label">{oLabel}</span>
        <span className="scoreboard__value">{scores.O}</span>
      </div>
    </div>
  );
}

export default ScoreBoard;

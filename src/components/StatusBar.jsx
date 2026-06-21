import React from 'react';
import './StatusBar.css';

function StatusBar({ currentPlayer, gameOver, winResult, cpuThinking, mode }) {
  if (cpuThinking) {
    return <p className="status status--thinking">Computer is thinking...</p>;
  }

  if (gameOver) {
    if (winResult) {
      const label =
        mode === 'cpu'
          ? winResult.winner === 'X'
            ? 'You win!'
            : 'Computer wins!'
          : `${winResult.winner} wins!`;
      return <p className="status status--winner">{label}</p>;
    }
    return <p className="status status--draw">It is a draw</p>;
  }

  const turnLabel =
    mode === 'cpu'
      ? currentPlayer === 'X'
        ? 'Your turn'
        : "Computer's turn"
      : `${currentPlayer}'s turn`;

  return (
    <p className="status">
      <span
        className="status__dot"
        style={{ background: currentPlayer === 'X' ? '#534ab7' : '#d85a30' }}
      />
      {turnLabel}
    </p>
  );
}

export default StatusBar;

import React from 'react';
import Cell from './Cell';
import './Board.css';

function Board({ board, onCellClick, winLine, disabled }) {
  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          onClick={() => onCellClick(index)}
          isWinning={winLine.includes(index)}
          disabled={disabled || !!value}
        />
      ))}
    </div>
  );
}

export default Board;

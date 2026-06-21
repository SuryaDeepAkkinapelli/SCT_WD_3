import React from 'react';
import './Cell.css';

function Cell({ value, onClick, isWinning, disabled }) {
  return (
    <button
      className={[
        'cell',
        value === 'X' ? 'cell--x' : '',
        value === 'O' ? 'cell--o' : '',
        isWinning ? 'cell--winning' : '',
        disabled ? 'cell--disabled' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      disabled={disabled || !!value}
      aria-label={value ? `${value} played here` : 'Empty cell'}
    >
      {value}
    </button>
  );
}

export default Cell;

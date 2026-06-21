import React from 'react';
import './ModeSelector.css';

function ModeSelector({ mode, difficulty, onModeChange, onDifficultyChange }) {
  return (
    <div className="mode-selector">
      <div className="mode-selector__tabs" role="group" aria-label="Game mode">
        <button
          className={`mode-tab ${mode === 'pvp' ? 'mode-tab--active' : ''}`}
          onClick={() => onModeChange('pvp')}
        >
          Two players
        </button>
        <button
          className={`mode-tab ${mode === 'cpu' ? 'mode-tab--active' : ''}`}
          onClick={() => onModeChange('cpu')}
        >
          vs Computer
        </button>
      </div>

      {mode === 'cpu' && (
        <div className="mode-selector__difficulty" role="group" aria-label="Difficulty">
          <span className="mode-selector__diff-label">Difficulty</span>
          <button
            className={`diff-tab ${difficulty === 'easy' ? 'diff-tab--active' : ''}`}
            onClick={() => onDifficultyChange('easy')}
          >
            Easy
          </button>
          <button
            className={`diff-tab ${difficulty === 'hard' ? 'diff-tab--active' : ''}`}
            onClick={() => onDifficultyChange('hard')}
          >
            Hard
          </button>
        </div>
      )}
    </div>
  );
}

export default ModeSelector;

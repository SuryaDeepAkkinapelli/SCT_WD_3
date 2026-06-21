import React from 'react';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';
import StatusBar from './components/StatusBar';
import ModeSelector from './components/ModeSelector';
import { useGameState } from './hooks/useGameState';
import './App.css';

function App() {
  const {
    board,
    currentPlayer,
    gameOver,
    winResult,
    scores,
    mode,
    difficulty,
    cpuThinking,
    handleCellClick,
    resetGame,
    changeMode,
    changeDifficulty,
  } = useGameState();

  const winLine = winResult ? winResult.line : [];

  return (
    <div className="app">
      <div className="game-container">
        <h1 className="game-title">Tic Tac Toe</h1>

        <ModeSelector
          mode={mode}
          difficulty={difficulty}
          onModeChange={changeMode}
          onDifficultyChange={changeDifficulty}
        />

        <StatusBar
          currentPlayer={currentPlayer}
          gameOver={gameOver}
          winResult={winResult}
          cpuThinking={cpuThinking}
          mode={mode}
        />

        <Board
          board={board}
          onCellClick={handleCellClick}
          winLine={winLine}
          disabled={gameOver || cpuThinking}
        />

        <ScoreBoard scores={scores} mode={mode} />

        <button className="btn-reset" onClick={resetGame}>
          New game
        </button>
      </div>
    </div>
  );
}

export default App;

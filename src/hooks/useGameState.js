import { useState, useCallback } from 'react';

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  return null;
}

function minimax(board, depth, isMaximizing) {
  const result = checkWinner(board);
  if (result?.winner === 'O') return 10 - depth;
  if (result?.winner === 'X') return depth - 10;
  if (board.every(Boolean)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    board.forEach((cell, i) => {
      if (!cell) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, depth + 1, false));
        board[i] = null;
      }
    });
    return best;
  } else {
    let best = Infinity;
    board.forEach((cell, i) => {
      if (!cell) {
        board[i] = 'X';
        best = Math.min(best, minimax(board, depth + 1, true));
        board[i] = null;
      }
    });
    return best;
  }
}

function getBestMove(board) {
  let bestScore = -Infinity;
  let move = null;
  board.forEach((cell, i) => {
    if (!cell) {
      board[i] = 'O';
      const score = minimax(board, 0, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  });
  return move;
}

function getEasyMove(board) {
  const empties = board.map((v, i) => (v ? null : i)).filter((i) => i !== null);
  if (Math.random() < 0.35) {
    return empties[Math.floor(Math.random() * empties.length)];
  }
  return getBestMove(board);
}

export function useGameState() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [gameOver, setGameOver] = useState(false);
  const [winResult, setWinResult] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });
  const [mode, setMode] = useState('pvp');
  const [difficulty, setDifficulty] = useState('easy');
  const [cpuThinking, setCpuThinking] = useState(false);

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameOver(false);
    setWinResult(null);
    setCpuThinking(false);
  }, []);

  const handleCellClick = useCallback(
    (index) => {
      if (board[index] || gameOver || cpuThinking) return;

      const newBoard = [...board];
      newBoard[index] = currentPlayer;

      const result = checkWinner(newBoard);
      if (result) {
        setBoard(newBoard);
        setWinResult(result);
        setGameOver(true);
        setScores((prev) => ({ ...prev, [result.winner]: prev[result.winner] + 1 }));
        return;
      }

      if (newBoard.every(Boolean)) {
        setBoard(newBoard);
        setGameOver(true);
        setScores((prev) => ({ ...prev, D: prev.D + 1 }));
        return;
      }

      const nextPlayer = currentPlayer === 'X' ? 'O' : 'X';
      setBoard(newBoard);
      setCurrentPlayer(nextPlayer);

      if (mode === 'cpu' && nextPlayer === 'O') {
        setCpuThinking(true);
        setTimeout(() => {
          const move = difficulty === 'hard' ? getBestMove([...newBoard]) : getEasyMove([...newBoard]);
          if (move === null) return;

          const cpuBoard = [...newBoard];
          cpuBoard[move] = 'O';

          const cpuResult = checkWinner(cpuBoard);
          if (cpuResult) {
            setBoard(cpuBoard);
            setWinResult(cpuResult);
            setGameOver(true);
            setScores((prev) => ({ ...prev, O: prev.O + 1 }));
          } else if (cpuBoard.every(Boolean)) {
            setBoard(cpuBoard);
            setGameOver(true);
            setScores((prev) => ({ ...prev, D: prev.D + 1 }));
          } else {
            setBoard(cpuBoard);
            setCurrentPlayer('X');
          }
          setCpuThinking(false);
        }, 420);
      }
    },
    [board, currentPlayer, gameOver, cpuThinking, mode, difficulty]
  );

  const changeMode = useCallback(
    (newMode) => {
      setMode(newMode);
      setScores({ X: 0, O: 0, D: 0 });
      resetGame();
    },
    [resetGame]
  );

  const changeDifficulty = useCallback(
    (newDiff) => {
      setDifficulty(newDiff);
      setScores({ X: 0, O: 0, D: 0 });
      resetGame();
    },
    [resetGame]
  );

  return {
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
  };
}

import { useState } from "react";
import Board from "./Board";

const Game = () => {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xTurn = currentMove % 2 === 0;

  function handlePlay(modifiedSquares) {
    setCurrentMove(history.length);
    const modifiedHistory = [...history, modifiedSquares];
    setHistory(modifiedHistory);
  }

  const historyTip = history[history.length - 1];

  function gotoPast(move) {
    const modifiedHistory = [...history.slice(0, move + 1)];
    setHistory(modifiedHistory);
    setCurrentMove(move);
  }

  function pastMoves() {
    return history.map((squares, move) => {
      return (
        <li key={move}>
          <button onClick={() => gotoPast(move)}>이동할 게임 #{move}</button>
        </li>
      );
    });
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xTurn={xTurn} squares={historyTip} onClick={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{pastMoves()}</ol>
      </div>
    </div>
  );
};

export default Game;

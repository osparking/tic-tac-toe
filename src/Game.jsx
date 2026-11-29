import { useState } from "react";
import { Board } from "./Board";

const Game = () => {
  const [xTurn, setXTurn] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const currentSqs = history[history.length - 1];

  function handlePlay(nextSqs) {
    setHistory([...history, nextSqs]);
    setXTurn(!xTurn);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xTurn={xTurn} squares={currentSqs} handlePlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{/*TODO*/}</ol>
      </div>
    </div>
  );
};

export default Game;

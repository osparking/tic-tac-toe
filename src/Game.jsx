import { useState } from "react";
import Board from "./Board";

const Game = () => {
  const [xTurn, setXTurn] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);

  function handlePlay(modifiedSquares) {
    setHistory([...history, modifiedSquares]);
    setXTurn(!xTurn);
  }

  const historyTip = history[history.length -1];

  return (
    <>
      <div>
        <Board xTurn={xTurn} squares={historyTip} onClick={handlePlay} />
      </div>
      <div></div>
    </>
  );
};

export default Game;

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

  function jumpTo(nextMove) {
    // 할일
  }

  const moves = history.map((squares, move) => {
    let description;

    if (move > 0) {
        description = '이동할 번호 #' + move;
    } else {
        description = '게임 시작 지점';
    }
    return (
        <li key={move}>
            <button onClick={() => jumpTo(move)}>{description}</button>
        </li>
    )
  })
  return (
    <div className="game">
      <div className="game-board">
        <Board xTurn={xTurn} squares={currentSqs} handlePlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
};

export default Game;

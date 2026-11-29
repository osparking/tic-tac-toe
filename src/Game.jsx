import { useState } from "react";
import { Board } from "./Board";

const Game = () => {
  const [xTurn, setXTurn] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSqs = history[currentMove];

  function handlePlay(nextSqs) {
    const newHistory = [...history.slice(0, currentMove + 1), nextSqs];
    setHistory(newHistory);
    setCurrentMove(newHistory.length - 1);
    setXTurn(!xTurn);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    setXTurn(nextMove % 2 === 0);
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

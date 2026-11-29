import { useState } from "react";
import calculateWinner from "./utilities";

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);
  function getStatus(xTurn) {
    return "다음 선수: " + (xTurn ? "X" : "O");
  }
  const [status, setStatus] = useState(getStatus(xTurn));
  const [winner, setWinner] = useState(null);

  function handleClick(i) {
    if (squares[i] || winner) {
      return;
    }
    const modifiedSquares = squares.slice();

    modifiedSquares[i] = xTurn ? "X" : "O";
    setXTurn(!xTurn);
    setStatus(getStatus(!xTurn));
    setSquares(modifiedSquares);
    
    const newWinner = calculateWinner(modifiedSquares);
    setWinner(newWinner);
    if (newWinner) {
      setStatus("승자: " + newWinner);
    }
  }

  return (
    <>
      <div>{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

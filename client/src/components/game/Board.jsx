import { useGame } from "../../context/GameContext.jsx";
import { sendWS } from "../../ws/wsClient.js";

export default function Board() {
  const { lobbyState, myPlayerId } = useGame();

  if (!lobbyState) return null;

  const me = lobbyState.players.find((p) => p.id === myPlayerId);
  const myRole = me?.role;
  const { board, nextTurn, winner, status } = lobbyState;

  const canPlay =
    status === "playing" &&
    (myRole === "X" || myRole === "O") &&
    !winner &&
    nextTurn === myRole;

  function handleClick(index) {
    if (!canPlay) return;
    if (board[index]) return;

    sendWS({
      type: "MOVE",
      payload: { index },
    });
  }

  let turnLabel = "";
  if (winner === "draw") {
    turnLabel = "Draw!";
  } else if (winner === "X" || winner === "O") {
    const winIsMe = myRole === winner;
    turnLabel = winIsMe ? "You win!" : `${winner} wins`;
  } else if (status === "playing") {
    if (myRole === "X" || myRole === "O") {
      turnLabel =
        nextTurn === myRole ? "Your turn" : `Opponent's turn (${nextTurn})`;
    } else {
      turnLabel = `Playing... Turn: ${nextTurn}`;
    }
  } else {
    turnLabel = "Waiting for players to ready up...";
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h3>{turnLabel}</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 100px)",
          gridTemplateRows: "repeat(3, 100px)",
          gap: 6,
          marginTop: 20,
        }}
      >
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            style={{
              width: 100,
              height: 100,
              fontSize: 40,
              borderRadius: 10,
              border: "1px solid #ccc",
              cursor: canPlay && !cell ? "pointer" : "default",
              background: cell
                ? cell === "X"
                  ? "#ffe5e5"
                  : "#e5f0ff"
                : "white",
            }}
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
}

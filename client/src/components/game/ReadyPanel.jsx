import { useGame } from "../../context/GameContext.jsx";
import { sendWS } from "../../ws/wsClient.js";

export default function ReadyPanel() {
  const { lobbyState, myPlayerId } = useGame();
  if (!lobbyState) return null;

  const me = lobbyState.players.find((p) => p.id === myPlayerId);
  if (!me) return <div>Select a role to get ready.</div>;

  const isPlayer = me.role === "X" || me.role === "O";
  const disabled = !isPlayer || lobbyState.status === "playing";

  function toggleReady() {
    if (disabled) return;
    sendWS({
      type: "SET_READY",
      payload: { ready: !me.ready },
    });
  }

  return (
    <div>
      <h3>Ready</h3>
      <button
        onClick={toggleReady}
        disabled={disabled}
        style={{
          padding: "10px 20px",
          borderRadius: 8,
          border: "none",
          background: me.ready ? "#2ecc71" : "#bdc3c7",
          color: "white",
          cursor: disabled ? "default" : "pointer",
          fontWeight: 600,
        }}
      >
        {me.ready ? "Ready ✓" : "Not Ready"}
      </button>
      {!isPlayer && (
        <div style={{ marginTop: 8, fontSize: 12, color: "#777" }}>
          Spectators cannot ready.
        </div>
      )}
    </div>
  );
}

import { useGame } from "../../context/GameContext.jsx";
import { sendWS } from "../../ws/wsClient.js";

export default function RoleSelector() {
  const { lobbyState, myPlayerId } = useGame();
  if (!lobbyState) return null;

  const me = lobbyState.players.find((p) => p.id === myPlayerId);
  if (!me) return null;

  const disabled = lobbyState.status === "playing";

  function setRole(role) {
    if (disabled) return;
    sendWS({
      type: "CHOOSE_ROLE",
      payload: { role },
    });
  }

  return (
    <div>
      <h3>Choose Role</h3>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <button
          onClick={() => setRole("X")}
          disabled={disabled}
          style={{
            flex: 1,
            padding: "8px 0",
            borderRadius: 6,
            border: "1px solid #e74c3c",
            background: me.role === "X" ? "#ffe5e5" : "white",
            cursor: disabled ? "default" : "pointer",
          }}
        >
          X
        </button>
        <button
          onClick={() => setRole("O")}
          disabled={disabled}
          style={{
            flex: 1,
            padding: "8px 0",
            borderRadius: 6,
            border: "1px solid #3498db",
            background: me.role === "O" ? "#e5f0ff" : "white",
            cursor: disabled ? "default" : "pointer",
          }}
        >
          O
        </button>
        <button
          onClick={() => setRole("spectator")}
          disabled={disabled}
          style={{
            flex: 1,
            padding: "8px 0",
            borderRadius: 6,
            border: "1px solid #aaa",
            background: me.role === "spectator" ? "#f0f0f0" : "white",
            cursor: disabled ? "default" : "pointer",
          }}
        >
          Spectator
        </button>
      </div>
      <div style={{ fontSize: 13, color: "#555" }}>
        Current role: <b>{me.role}</b>
      </div>
    </div>
  );
}

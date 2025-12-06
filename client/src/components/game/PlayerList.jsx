import { useGame } from "../../context/GameContext.jsx";

export default function PlayerList() {
  const { lobbyState, myPlayerId } = useGame();
  if (!lobbyState) return null;

  const winnerRole = lobbyState.winner;

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Players</h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {lobbyState.players.map((p) => {
          const isMe = p.id === myPlayerId;
          const roleColor =
            p.role === "X"
              ? "#e74c3c"
              : p.role === "O"
              ? "#3498db"
              : "#777";

          const isWinner =
            winnerRole &&
            winnerRole !== "draw" &&
            p.role === winnerRole;

          return (
            <div
              key={p.id}
              style={{
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid #d0d0d0",
                background: isMe ? "#eef5ff" : "white",
                boxShadow: isMe ? "0 0 5px rgba(52,152,219,0.4)" : "none",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <b style={{ color: roleColor }}>{p.role.toUpperCase()}</b>{" "}
                {p.name} {isMe && "(you)"}
                {isWinner && " 👑"}
              </div>

              <div
                style={{
                  fontSize: 13,
                  color: p.ready ? "#2ecc71" : "#777",
                }}
              >
                {p.ready ? "● Ready" : "○ Not Ready"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

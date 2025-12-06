import { useGame } from "../../context/GameContext.jsx";

export default function Dashboard() {
  const { lobbyState } = useGame();
  if (!lobbyState) return null;

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Stats</h3>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 14,
        }}
      >
        <thead>
          <tr>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
              Player
            </th>
            <th style={{ textAlign: "right", borderBottom: "1px solid #ddd" }}>
              W
            </th>
            <th style={{ textAlign: "right", borderBottom: "1px solid #ddd" }}>
              L
            </th>
            <th style={{ textAlign: "right", borderBottom: "1px solid #ddd" }}>
              D
            </th>
          </tr>
        </thead>
        <tbody>
          {lobbyState.players.map((p) => (
            <tr key={p.id}>
              <td style={{ padding: "4px 0" }}>{p.name}</td>
              <td style={{ textAlign: "right" }}>{p.stats.wins}</td>
              <td style={{ textAlign: "right" }}>{p.stats.losses}</td>
              <td style={{ textAlign: "right" }}>{p.stats.draws}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

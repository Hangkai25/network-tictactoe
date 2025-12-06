import { useEffect, useState } from "react";
import { useGame } from "../context/GameContext.jsx";
import useWebSocket from "../hooks/useWebSocket.js";
import { sendWS } from "../ws/wsClient.js";

export default function LobbyScreen({ onJoinLobby }) {
  const { myName, setMyName } = useGame();
  const [lobbies, setLobbies] = useState([]);

  useWebSocket((msg) => {
    if (msg.type === "LOBBY_LIST") {
      setLobbies(msg.payload);
    }
    if (msg.type === "LOBBY_CREATED") {
      const id = msg.payload.id;
      onJoinLobby(id);
    }
  });

  useEffect(() => {
    sendWS({ type: "GET_LOBBIES" });
  }, []);

  function handleCreateLobby() {
    if (!myName.trim()) {
      alert("Please enter your name first.");
      return;
    }
    sendWS({ type: "CREATE_LOBBY" });
  }

  function handleJoinLobby(id) {
    if (!myName.trim()) {
      alert("Please enter your name first.");
      return;
    }
    onJoinLobby(id);
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 60,
        background: "#f2f5fa",
      }}
    >
      <h1>Network Tic-Tac-Toe</h1>
      <div style={{ marginBottom: 16 }}>
        <input
          placeholder="Enter your name"
          value={myName}
          onChange={(e) => setMyName(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            marginRight: 8,
          }}
        />
        <button
          onClick={handleCreateLobby}
          style={{
            padding: "8px 14px",
            borderRadius: 6,
            border: "none",
            background: "#4a90e2",
            color: "white",
            cursor: "pointer",
          }}
        >
          Create Lobby
        </button>
      </div>

      <div
        style={{
          width: 400,
          background: "white",
          borderRadius: 8,
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: 16,
        }}
      >
        <h3>Available Lobbies</h3>
        <button
          onClick={() => sendWS({ type: "GET_LOBBIES" })}
          style={{
            marginBottom: 10,
            padding: "4px 8px",
            borderRadius: 4,
            border: "1px solid #ccc",
            cursor: "pointer",
          }}
        >
          Refresh
        </button>
        <div>
          {lobbies.length === 0 && <div>No lobbies yet.</div>}
          {lobbies.map((lobby) => (
            <div
              key={lobby.id}
              style={{
                padding: "8px 10px",
                borderRadius: 6,
                border: "1px solid #ddd",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 6,
              }}
            >
              <div>
                <b>{lobby.id}</b> &nbsp;
                <span>{lobby.count} players</span> &nbsp;
                <span>({lobby.status})</span>
              </div>
              <button
                onClick={() => handleJoinLobby(lobby.id)}
                style={{
                  padding: "4px 10px",
                  borderRadius: 4,
                  border: "none",
                  background: "#4a90e2",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Join
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

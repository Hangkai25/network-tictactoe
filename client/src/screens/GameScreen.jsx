import { useEffect } from "react";
import { useGame } from "../context/GameContext.jsx";
import Board from "../components/game/Board.jsx";
import ChatBox from "../components/game/ChatBox.jsx";
import PlayerList from "../components/game/PlayerList.jsx";
import RoleSelector from "../components/game/RoleSelector.jsx";
import ReadyPanel from "../components/game/ReadyPanel.jsx";
import Dashboard from "../components/game/Dashboard.jsx";
import useWebSocket from "../hooks/useWebSocket.js";
import { sendWS } from "../ws/wsClient.js";

export default function GameScreen({ lobbyId }) {
  const { myName, myPlayerId, setMyPlayerId, lobbyState, setLobbyState } =
    useGame();

  useWebSocket((msg) => {
    if (msg.type === "LOBBY_STATE") {
      const state = msg.payload;
      if (!state || state.lobbyId !== lobbyId) return;

      if (!myPlayerId) {
        const me = state.players.find((p) => p.name === myName);
        if (me) setMyPlayerId(me.id);
      }

      setLobbyState(state);
    }
  });

  useEffect(() => {
    sendWS({
      type: "JOIN_LOBBY",
      payload: { lobbyId, name: myName },
    });
  }, [lobbyId, myName]);

  if (!lobbyState) return <div>Joining lobby...</div>;

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#f2f5fa",
      }}
    >
      <div
        style={{
          padding: "12px 20px",
          background: "#4a90e2",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ margin: 0 }}>Lobby {lobbyState.lobbyId}</h2>
      </div>

      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "350px 1fr 350px",
          gap: 20,
          padding: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 15,
          }}
        >
          <div
            style={{
              background: "white",
              padding: 15,
              borderRadius: 8,
              boxShadow: "0 2px 5px #ddd",
            }}
          >
            <PlayerList />
          </div>

          <div
            style={{
              background: "white",
              padding: 15,
              borderRadius: 8,
              boxShadow: "0 2px 5px #ddd",
            }}
          >
            <RoleSelector />
          </div>

          <div
            style={{
              background: "white",
              padding: 15,
              borderRadius: 8,
              textAlign: "center",
              boxShadow: "0 2px 5px #ddd",
            }}
          >
            <ReadyPanel />
          </div>
        </div>

        <div
          style={{
            background: "white",
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 2px 5px #ccc",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Board />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <div
            style={{
              background: "white",
              padding: 15,
              borderRadius: 8,
              boxShadow: "0 2px 5px #ddd",
            }}
          >
            <Dashboard />
          </div>

          <div
            style={{
              flex: 1,
              background: "white",
              padding: 15,
              borderRadius: 8,
              boxShadow: "0 2px 5px #ddd",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <ChatBox />
          </div>
        </div>
      </div>
    </div>
  );
}

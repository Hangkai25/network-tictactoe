import { useEffect, useRef, useState } from "react";
import { useGame } from "../../context/GameContext.jsx";
import { sendWS } from "../../ws/wsClient.js";

export default function ChatBox() {
  const { lobbyState, myPlayerId } = useGame();
  const [text, setText] = useState("");
  const scrollRef = useRef(null);

  if (!lobbyState) return null;

  const me = lobbyState.players.find((p) => p.id === myPlayerId);
  if (!me) return null;

  const messages = lobbyState.messages || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  function send() {
    if (!text.trim()) return;

    sendWS({
      type: "SEND_CHAT",
      payload: { name: me.name, content: text },
    });

    setText("");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <h3 style={{ margin: "0 0 10px 0" }}>Chat</h3>

      <div
        ref={scrollRef}
        style={{
          flex: 1,
          border: "1px solid #ddd",
          background: "#f8f8f8",
          padding: "10px",
          borderRadius: 8,
          overflowY: "auto",
          marginBottom: 12,
        }}
      >
        {messages.map((m, i) => {
          if (m.system) {
            return (
              <div
                key={i}
                style={{
                  textAlign: "center",
                  color: "#888",
                  fontSize: 12,
                  margin: "4px 0",
                }}
              >
                {m.content}
              </div>
            );
          }

          const isMe = m.name === me.name;

          return (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: isMe ? "flex-end" : "flex-start",
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  maxWidth: "70%",
                  padding: "8px 12px",
                  borderRadius: 12,
                  background: isMe ? "#d4e7ff" : "#ffffff",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
                  whiteSpace: "pre-wrap",
                }}
              >
                {!isMe && (
                  <div
                    style={{
                      fontWeight: 600,
                      marginBottom: 3,
                      color: "#4a4a4a",
                      fontSize: 13,
                    }}
                  >
                    {m.name}
                  </div>
                )}
                <div>{m.content}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 8,
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
        <button
          onClick={send}
          style={{
            padding: "10px 18px",
            background: "#4a90e2",
            color: "white",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

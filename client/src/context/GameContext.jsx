import React, { createContext, useContext, useState } from "react";

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [myName, setMyName] = useState("");
  const [myPlayerId, setMyPlayerId] = useState(null);
  const [lobbyState, setLobbyState] = useState(null);

  return (
    <GameContext.Provider
      value={{
        myName,
        setMyName,
        myPlayerId,
        setMyPlayerId,
        lobbyState,
        setLobbyState,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used inside GameProvider");
  return ctx;
}

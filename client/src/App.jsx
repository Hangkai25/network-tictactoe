import { useState } from "react";
import { useGame } from "./context/GameContext.jsx";
import LobbyScreen from "./screens/LobbyScreen.jsx";
import GameScreen from "./screens/GameScreen.jsx";

export default function App() {
  const { myName } = useGame();
  const [currentLobbyId, setCurrentLobbyId] = useState(null);

  if (!currentLobbyId) {
    return <LobbyScreen onJoinLobby={setCurrentLobbyId} />;
  }

  return <GameScreen lobbyId={currentLobbyId} />;
}

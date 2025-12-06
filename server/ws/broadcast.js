function broadcastToLobby(lobby, message) {
  const data = JSON.stringify(message);
  Object.values(lobby.players).forEach((p) => {
    if (p.ws && p.ws.readyState === 1) {
      p.ws.send(data);
    }
  });
}

module.exports = { broadcastToLobby };

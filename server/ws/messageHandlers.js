const lobbyManager = require("./lobbyManager");

module.exports = function messageHandlers(ws, msg) {
  const { type, payload } = msg;
  const lobbyId = ws.lobbyId;
  const lobby = lobbyManager.lobbies[lobbyId];

  switch (type) {
    case "GET_LOBBIES":
      ws.send(
        JSON.stringify({
          type: "LOBBY_LIST",
          payload: lobbyManager.getLobbyList(),
        })
      );
      break;

    case "CREATE_LOBBY": {
      const id = lobbyManager.createLobby();
      ws.send(JSON.stringify({ type: "LOBBY_CREATED", payload: { id } }));
      break;
    }

    case "JOIN_LOBBY":
      lobbyManager.joinLobby(ws, payload.lobbyId, payload.name);
      break;

    case "CHOOSE_ROLE":
      lobbyManager.chooseRole(lobby, ws.id, payload.role);
      break;

    case "SET_READY":
      lobbyManager.setReady(lobby, ws.id, payload.ready);
      break;

    case "MOVE":
      if (!lobby) return;
      const player = lobby.players[ws.id];
      if (!player) return;

      if (lobby.status === "playing") {
        const moved = lobby.game.makeMove(payload.index);

        if (!moved) {
          return;
        }

        if (lobby.game.winner) {
          const winnerRole = lobby.game.winner;

          if (winnerRole === "draw") {
            lobbyManager.addSystemMessage(lobby, `Game ended in a draw`);
            Object.values(lobby.players).forEach((p) => p.stats.draws++);
          } else {
            const winnerPlayer = Object.values(lobby.players).find(
              (p) => p.role === winnerRole
            );

            if (winnerPlayer) {
              winnerPlayer.stats.wins++;
              lobbyManager.addSystemMessage(
                lobby,
                `${winnerPlayer.name} wins`
              );
            }

            if (player.role !== winnerRole) {
              player.stats.losses++;
            }
          }

          lobby.status = "selecting";
          Object.values(lobby.players).forEach((p) => (p.ready = false));
        }
      }

      lobbyManager.sendLobbyState(lobbyId);
      break;

    case "SEND_CHAT":
      if (!lobby) return;
      lobby.messages.push({
        name: payload.name,
        content: payload.content,
      });
      lobbyManager.sendLobbyState(lobbyId);
      break;

    default:
      console.log("Unknown message:", type);
  }
};

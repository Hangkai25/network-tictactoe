const Lobby = require("../models/Lobby");
const Player = require("../models/Player");
const { broadcastToLobby } = require("./broadcast");

const lobbies = {};

function addSystemMessage(lobby, content) {
  if (!lobby) return;
  lobby.messages.push({
    system: true,
    content,
    timestamp: Date.now(),
  });
}

function getLobbyList() {
  return Object.values(lobbies).map((l) => ({
    id: l.id,
    count: Object.keys(l.players).length,
    status: l.status,
  }));
}

function createLobby() {
  const id = Math.random().toString(36).slice(2, 8);
  lobbies[id] = new Lobby(id);
  console.log(`[LOBBY] Created lobby ${id}`);
  return id;
}

function joinLobby(ws, lobbyId, name) {
  const lobby = lobbies[lobbyId];
  if (!lobby) return;

  const player = new Player(ws.id, name, ws);
  lobby.players[player.id] = player;
  ws.lobbyId = lobbyId;

  addSystemMessage(lobby, `${player.name} joined the lobby`);
  sendLobbyState(lobbyId);
}

function chooseRole(lobby, playerId, role) {
  if (!lobby || !lobby.players[playerId]) return;

  const player = lobby.players[playerId];

  if (role === "X" || role === "O") {
    const taken = Object.values(lobby.players).some(
      (p) => p.role === role && p.id !== playerId
    );
    if (taken) return;
  }

  player.role = role;
  player.ready = false;

  if (role === "spectator") {
    addSystemMessage(lobby, `${player.name} became a spectator`);
  } else {
    addSystemMessage(lobby, `${player.name} chose ${role}`);
  }

  sendLobbyState(lobby.id);
}

function setReady(lobby, playerId, ready) {
  if (!lobby || !lobby.players[playerId]) return;

  const player = lobby.players[playerId];
  if (player.role === "spectator") return;

  player.ready = ready;

  addSystemMessage(
    lobby,
    `${player.name} is ${ready ? "ready" : "not ready"}`
  );

  const players = Object.values(lobby.players);
  const X = players.find((p) => p.role === "X");
  const O = players.find((p) => p.role === "O");

  if (X && O && X.ready && O.ready) {
    lobby.status = "playing";
    lobby.game.reset();

    addSystemMessage(
      lobby,
      `Game started (X: ${X.name}, O: ${O.name})`
    );
  }

  sendLobbyState(lobby.id);
}

function sendLobbyState(lobbyId) {
  const lobby = lobbies[lobbyId];
  if (!lobby) return;

  broadcastToLobby(lobby, {
    type: "LOBBY_STATE",
    payload: {
      lobbyId: lobby.id,
      status: lobby.status,
      players: lobby.getPlayersArray(),
      board: lobby.game.board,
      nextTurn: lobby.game.nextTurn,
      winner: lobby.game.winner,
      messages: lobby.messages,
    },
  });
}

function handleDisconnect(ws) {
  const lobbyId = ws.lobbyId;
  if (!lobbyId) return;

  const lobby = lobbies[lobbyId];
  if (!lobby) return;

  const player = lobby.players[ws.id];
  if (!player) return;

  const role = player.role;
  const name = player.name;

  delete lobby.players[ws.id];

  addSystemMessage(lobby, `${name} left the lobby`);

  if (Object.keys(lobby.players).length === 0) {
    delete lobbies[lobbyId];
    console.log(`[LOBBY] Deleted empty lobby ${lobbyId}`);
    return;
  }

  if (lobby.status === "playing" && (role === "X" || role === "O")) {
    const opponentRole = role === "X" ? "O" : "X";
    const opponent = Object.values(lobby.players).find(
      (p) => p.role === opponentRole
    );

    if (opponent) {
      lobby.game.winner = opponentRole;
      opponent.stats.wins++;
      addSystemMessage(lobby, `${opponent.name} wins (opponent left)`);
    } else {
      lobby.game.winner = "draw";
      addSystemMessage(lobby, `Game ended in a draw`);
    }

    lobby.status = "selecting";
    Object.values(lobby.players).forEach((p) => (p.ready = false));
  }

  sendLobbyState(lobbyId);
}

module.exports = {
  lobbies,
  createLobby,
  getLobbyList,
  joinLobby,
  chooseRole,
  setReady,
  sendLobbyState,
  handleDisconnect,
  addSystemMessage,
};

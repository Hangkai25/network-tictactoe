const GameState = require("./GameState");

class Lobby {
  constructor(id) {
    this.id = id;
    this.players = {}; // id -> Player
    this.status = "selecting"; // "selecting" | "playing"
    this.game = new GameState();
    this.messages = []; // chat + system messages
  }

  getPlayersArray() {
    return Object.values(this.players).map((p) => ({
      id: p.id,
      name: p.name,
      role: p.role,
      ready: p.ready,
      stats: p.stats
    }));
  }
}

module.exports = Lobby;

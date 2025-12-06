class Player {
  constructor(id, name, ws) {
    this.id = id;
    this.name = name;
    this.ws = ws;
    this.role = "spectator"; // "X", "O", "spectator"
    this.ready = false;
    this.stats = {
      wins: 0,
      losses: 0,
      draws: 0
    };
  }
}

module.exports = Player;

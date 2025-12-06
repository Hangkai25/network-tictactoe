class GameState {
  constructor() {
    this.board = Array(9).fill(null);
    this.nextTurn = "X";
    this.winner = null; // "X", "O", "draw", or null
  }

  reset() {
    this.board = Array(9).fill(null);
    this.nextTurn = "X";
    this.winner = null;
  }

  makeMove(index) {
    if (this.winner) return false;
    if (index < 0 || index > 8) return false;
    if (this.board[index] !== null) return false;

    this.board[index] = this.nextTurn;
    this.checkWinner();
    if (!this.winner) {
      this.nextTurn = this.nextTurn === "X" ? "O" : "X";
    }
    return true;
  }

  checkWinner() {
    const b = this.board;
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    for (const [a,b1,c] of lines) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        this.winner = b[a];
        return;
      }
    }
    if (b.every(cell => cell)) {
      this.winner = "draw";
    }
  }
}

module.exports = GameState;

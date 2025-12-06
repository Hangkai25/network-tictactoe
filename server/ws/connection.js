const messageHandlers = require("./messageHandlers");
const { handleDisconnect } = require("./lobbyManager");

module.exports = function handleConnection(ws) {
  ws.id = Math.random().toString(36).slice(2, 10);
  ws.lobbyId = null;

  console.log(`[CONN] Player ${ws.id} connected`);

  ws.on("message", (raw) => {
    try {
      const msg = JSON.parse(raw.toString());
      messageHandlers(ws, msg);
    } catch (e) {
      console.error("Invalid JSON:", raw);
    }
  });

  ws.on("close", () => {
    console.log(`[CONN] Player ${ws.id} disconnected`);
    handleDisconnect(ws);
  });
};

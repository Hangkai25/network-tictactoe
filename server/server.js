const WebSocket = require("ws");
const handleConnection = require("./ws/connection");

const PORT = 8080;
const wss = new WebSocket.Server({ port: PORT });

console.log(`WebSocket server running on ws://localhost:${PORT}`);

wss.on("connection", (ws) => {
  handleConnection(ws);
});

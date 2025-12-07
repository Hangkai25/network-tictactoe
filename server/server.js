const WebSocket = require("ws");
const handleConnection = require("./ws/connection");

const PORT = process.env.PORT || 8080;

const server = require("http").createServer();
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  handleConnection(ws);
});

server.listen(PORT, () => {
  console.log(`WebSocket server running on port ${PORT}`);
});

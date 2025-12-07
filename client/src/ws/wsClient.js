let socket = null;
const listeners = new Set();

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8080";

function setupSocket() {
  socket = new WebSocket(WS_URL);

  socket.onopen = () => {
    console.log("WS connected:", WS_URL);
  };

  socket.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      listeners.forEach((fn) => fn(msg));
    } catch (e) {
      console.error("Invalid WS message", e);
    }
  };

  socket.onclose = () => {
    console.log("WS closed, retrying...");
    setTimeout(initWebSocket, 1000);
  };
}

export function initWebSocket() {
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING)
  ) {
    return;
  }
  setupSocket();
}

export function sendWS(data) {
  if (!socket) initWebSocket();

  const json = JSON.stringify(data);

  if (socket.readyState === WebSocket.OPEN) {
    socket.send(json);
  } else {
    const handler = () => {
      socket.send(json);
      socket.removeEventListener("open", handler);
    };
    socket.addEventListener("open", handler);
  }
}

export function subscribeWS(handler) {
  listeners.add(handler);
  return () => listeners.delete(handler);
}

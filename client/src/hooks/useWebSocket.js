import { useEffect } from "react";
import { initWebSocket, subscribeWS } from "../ws/wsClient";

export default function useWebSocket(onMessage) {
  useEffect(() => {
    initWebSocket();
    const unsubscribe = subscribeWS(onMessage);
    return () => unsubscribe();
  }, [onMessage]);
}

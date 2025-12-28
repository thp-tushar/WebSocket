import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [socket, setSocket] = useState<null | WebSocket>(null);
  const [latestMessage, setLatestMessage] = useState(null);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    socket.onopen = () => {
      console.log("WebSocket Client Connected");
      setSocket(socket);
    };

    socket.onmessage = (message) => {
      console.log("Received: " + message.data);
      setLatestMessage(message.data);
    };

    return () => {
      socket.close();
    }

  }, []);

  if (!socket) {
    return <div>Connecting to socket server....</div>;
  }

  return <>{latestMessage}</>;
}

export default App;

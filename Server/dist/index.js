import express from 'express';
import WebSocket, { WebSocketServer } from 'ws';
const app = express();
app.get('/', (req, res) => {
    res.send('Hello from Express!');
});
const httpServer = app.listen(8080, () => {
    console.log("Server running on port 8080");
});
const wss = new WebSocketServer({ server: httpServer });
wss.on('connection', (ws) => {
    console.log("Client connected");
    ws.on('message', (data, isBinary) => {
        console.log("Received from client:", data.toString());
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: isBinary });
            }
        });
    });
    ws.send('Hello! Message From Server!!');
});
//# sourceMappingURL=index.js.map
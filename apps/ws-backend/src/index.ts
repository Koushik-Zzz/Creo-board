import { createServer } from 'http'
import { WebSocketServer } from 'ws'

const server = createServer()

const wss = new WebSocketServer({ server })

wss.on('connection', (ws) => {
    ws.on('error', console.error)

    ws.on('message', (message) => {
        console.log(`Received: ${message}`)
    })
})

server.listen(5757, () => {
    console.log(`WebSocket server is running at wss://localhost:5757`)
})
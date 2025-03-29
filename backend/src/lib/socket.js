import { Server } from 'socket.io';
import http from 'http'; 
import express from 'express'; 

const app = express(); 
const server = http.createServer(app); 

const onlineConnectedUserPool = { }; // { UserId: SocketId }

const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173']
    }
});

export function getRecipientSocketId(userId) {
    return onlineConnectedUserPool[userId];
};  

const sendOnlineFriendsToUser = (userId) => {
    
};

io.on('connection', (socket) => {
    const userId = socket.handshake.query.UserId;
    if (userId) onlineConnectedUserPool[userId] = socket.id;

    io.emit('getOnlineUsers', Object.keys(onlineConnectedUserPool));

    socket.on('disconnect', () => {
        delete onlineConnectedUserPool[userId];
        io.emit('getOnlineUsers', Object.keys(onlineConnectedUserPool));
    });
});

export { io, app, server };
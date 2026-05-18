const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from 'public' folder
app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Người chơi join vào phòng
    socket.on('joinRoom', (roomCode) => {
        socket.join(roomCode);
        console.log(`Socket ${socket.id} joined room ${roomCode}`);
    });

    // Trung chuyển mọi hành động (action) đến các người chơi khác trong phòng
    socket.on('gameAction', (data) => {
        const { room, type, senderId, payload } = data;
        
        // Gửi cho tất cả mọi người TRONG PHÒNG, TRỪ người gửi
        socket.to(room).emit('gameAction', { type, senderId, payload });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server Lô Tô đang chạy tại http://localhost:${PORT}`);
});

const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http, { cors: { origin: "*" } });

io.on('connection', (socket) => {
  socket.on('join', (ism) => {
    socket.ism = ism;
    io.emit('xabar', { kimdan: 'ADMIN', matn: ism + ' chatga kirdi!' });
  });

  socket.on('yozish', (xabar) => {
    io.emit('xabar', { kimdan: socket.ism, matn: xabar });
  });
});

http.listen(3000, () => { console.log('Chat tayyor! Manzil: localhost:3000'); });
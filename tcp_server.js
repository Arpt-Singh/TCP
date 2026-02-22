const net = require('net');

const server = net.createServer((socket) => {
  console.log('Client connected');
  socket.write('Welcome to the TCP server!\n');
  socket.on('data', (data) => {
    console.log(data.toString())
  })
})

server.listen(8080)

const express = require("express");
const http = require("http");
const path = require("path");
const {Server} = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

//socket.io
io.on('connection', (socket)=>{
    console.log("A user connected", socket.id); 
})

app.use(express.static(path.resolve("./public")));

app.get("/", (req, res)=>{
    return res.sendFile("/public/index.html");
});

server.listen(9000, (req, res)=>{
    console.log("listening at 9000");
})
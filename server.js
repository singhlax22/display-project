const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {

    console.log("User Connected");

    socket.on("create-display", (videoLink) => {

        const displayId =
        Math.floor(Math.random() * 50000);

        socket.emit("new-display", {

            id: displayId,
            video: videoLink

        });

    });

    socket.on("watch-time", (data) => {

        console.log(

            "Display:",
            data.id,

            "Watch Time:",
            data.time

        );

    });

});

server.listen(3000, () => {

    console.log(
        "Server Running On Port 3000"
    );

});
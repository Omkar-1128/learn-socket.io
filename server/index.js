import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import { createServer } from "http";

const app = express();
const port = 8080;

app.use(express.json());
app.use(cors());

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  console.log("User Connected.");
  console.log("socket id: ", socket.id);

  socket.emit("welcome", "Welcome to server.");
  // socket.broadcast.emit("welcome", `${socket.id} Joined the server.`);

  socket.on("message", (data) => {
    console.log(data);

    // socket.broadcast.emit("receiveMSG", {
    //   message: data.message,
    //   socketId: socket.id,
    // });
    if (data.roomId) {
      io.to(data.roomId).emit("receiveMSG", {
        message: data.message,
        socketId: socket.id,
        from: data.from,
      });
    } else {
      io.emit("receiveMSG", {
        message: data.message,
        socketId: socket.id,
        from: data.from,
      });
    }
  });

  socket.on("disconnect", () => {
    console.log(`Socket Disconnected: ${socket.id}`);
  });
});

app.get("/", (req, res) => {
  res.send("Hello User.");
});

server.listen(port, () => {
  console.log(`Server Listening on PORT ${port}`);
});

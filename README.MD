# HTTP

HTTP (HyperText Transfer Protocol) is a request-response protocol used
by browsers and servers.

```text
Client -------------> Server
      Request

Client <------------- Server
      Response
```

- Stateless
- Request → Response
- Connection closes after every response
- Used for REST APIs

Example:

```js
app.get("/", (req, res) => {
  res.send("Hello World");
});
```

---

# WebSocket

WebSocket creates a **persistent connection** between the client and the
server.

```text
Client <===================> Server
```

Features:

- Full duplex communication
- Real-time
- Persistent connection
- Low latency

---

# HTTP vs WebSocket

HTTP WebSocket

---

Request → Response Two-way communication
Connection closes Connection remains open
Client starts communication Client or Server can start
Higher latency Lower latency
Used for APIs Used for chats, games, notifications

---

# Socket.IO

Socket.IO is a JavaScript library built on top of WebSocket that
provides real-time communication.

Features:

- Automatic reconnection
- Event-based communication
- Rooms
- Broadcasting
- Fallback support

Install:

```bash
npm install socket.io
npm install socket.io-client
```

---

# Socket vs IO

## io

Represents the **entire Socket.IO server**.

```js
io.emit("message", "Hello Everyone");
```

Sends data to **all connected clients**.

---

## socket

Represents **one connected client**.

```js
socket.id;
```

Every connected user has a unique socket.

Diagram:

```text
io
├── socket 1
├── socket 2
├── socket 3
└── socket 4
```

---

# Client-Server Connection Flow

```text
Client

↓

io("http://localhost:8080")

↓

Server

↓

io.on("connection", socket => {})

↓

Connection Established
```

---

# Events

Socket.IO works using **events**.

Examples:

- connection
- disconnect
- message
- join-room
- receiveMSG
- typing

You can also create custom events.

---

# emit()

Used to **send** an event.

```js
socket.emit("message", {
  from: "Omkar",
  message: "Hello",
});
```

Server:

```js
socket.on("message", (data) => {
  console.log(data);
});
```

---

# on()

Used to **listen** for an event.

```js
socket.on("receiveMSG", (data) => {
  console.log(data);
});
```

Flow:

```text
emit()

↓

Network

↓

on()

↓

Callback Executes
```

---

# Broadcast

Broadcast sends a message to **everyone except the sender**.

```js
socket.broadcast.emit("new-user", "Omkar joined");
```

Room broadcast:

```js
socket.broadcast.to("room1").emit("message", data);
```

---

# Rooms

Rooms divide users into groups.

Join:

```js
socket.join("room1");
```

Send message:

```js
io.to("room1").emit("receiveMSG", data);
```

Only users inside the room receive the message.

---

# Common Methods

## Server

```js
io.on("connection", callback);

io.emit("event", data);

socket.emit("event", data);

socket.broadcast.emit("event", data);

socket.join("room");

socket.leave("room");

io.to("room").emit("event", data);

socket.on("disconnect", callback);
```

## Client

```js
const socket = io("http://localhost:8080");

socket.emit("event", data);

socket.on("event", callback);

socket.disconnect();
```

---

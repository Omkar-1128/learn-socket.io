import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:8080");

function App() {
  const [name, setName] = useState(null);
  const [currName, setCurrName] = useState("");
  const [message, setMessage] = useState("");
  const [msgArr, setMsgArr] = useState([]);
  const [currRoomId, setCurrRoomId] = useState("");
  const [roomId, setRoomId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    socket.emit("message", { message, from: name, roomId });
    setMessage("");
  }

  useEffect(() => {
    const receiveMessage = (data) => {
      setMsgArr((prev) => [...prev, data]);
    };

    socket.on("receiveMSG", receiveMessage);

    return () => {
      socket.off("receiveMSG", receiveMessage);
    };
  }, [name]);

  // useEffect(() => {
  //   console.log(msgArr);
  // }, [msgArr]);

  function handleCurrName(e) {
    e.preventDefault();

    if (!currName.trim()) return;

    setName(currName.trim());
    setCurrName("");
  }

  if (!name) {
    return (
      <form onSubmit={handleCurrName}>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={currName}
          onChange={(e) => {
            setCurrName(e.target.value);
          }}
        />
        <button type="submit">Enter</button>
      </form>
    );
  }

  function handleJoinRoom() {
    if (!currRoomId.trim()) return;

    setRoomId(currRoomId.trim());

    socket.emit("join-room", currRoomId.trim());

    setCurrRoomId("");
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: "80%",
          height: "650px",
          borderRadius: "20px",
        }}
      >
        {/* Header */}
        <div className="card-header bg-primary text-white text-center fs-4 fw-bold">
          💬 Socket.IO Chat
          <h6>Your Socket ID: {socket.id}</h6>
          {roomId && <h6 className="text-warning">Current Room: {roomId}</h6>}
        </div>

        {/* Messages */}
        <div
          className="card-body"
          style={{
            overflowY: "auto",
            background: "#f5f5f5",
          }}
        >
          {msgArr.map((item, index) => {
            const isMe = item.socketId === socket.id;

            return (
              <div
                key={index}
                className={`d-flex ${
                  isMe ? "justify-content-end" : "justify-content-start"
                } mb-3`}
              >
                <div
                  style={{
                    maxWidth: "70%",
                    background: isMe ? "#0d6efd" : "#e9ecef",
                    color: isMe ? "#fff" : "#000",
                    padding: "10px 15px",
                    borderRadius: "15px",
                  }}
                >
                  <small
                    style={{
                      display: "block",
                      fontWeight: "bold",
                      marginBottom: "4px",
                      color: isMe ? "#dbeafe" : "#555",
                    }}
                  >
                    {item.from}
                  </small>

                  <div>{item.message}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div className="card-footer bg-white">
          <form onSubmit={handleSubmit} className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button className="btn btn-primary px-4">Send</button>
          </form>
          <input
            type="text"
            id="room"
            className="form-control my-2"
            placeholder="Enter Room ID"
            value={currRoomId}
            onChange={(e) => setCurrRoomId(e.target.value)}
          />
          <button
            className="btn btn-success"
            type="button"
            onClick={handleJoinRoom}
          >
            Join Room
          </button>
        </div>
      </div>
      <div></div>
    </div>
  );
}

export default App;

const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const onlineUsers = new Map();

module.exports = (io) => {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      const user = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = user;
      next();
    } catch {
      next(new Error("Authentication error"));
    }
  });

  io.on("connection", async (socket) => {
    const userId = socket.user.id;
    onlineUsers.set(userId, socket.id);

    await pool.query("UPDATE users SET is_online=true WHERE id=$1", [userId]);

   socket.on("send_message", async ({ receiverId, message }) => {
  console.log("SEND MESSAGE EVENT HIT");
  console.log("Sender:", userId);
  console.log("Receiver:", receiverId);
  console.log("Message:", message);

  await pool.query(
    "INSERT INTO messages(sender_id, receiver_id, message) VALUES($1,$2,$3)",
    [userId, receiverId, message]
  );

  console.log("MESSAGE STORED IN DB");


      const receiverSocket = onlineUsers.get(receiverId);
      if (receiverSocket) {
        io.to(receiverSocket).emit("receive_message", {
          senderId: userId,
          message
        });
      }
    });

    socket.on("disconnect", async () => {
      onlineUsers.delete(userId);
      await pool.query("UPDATE users SET is_online=false WHERE id=$1", [userId]);
    });
  });
};
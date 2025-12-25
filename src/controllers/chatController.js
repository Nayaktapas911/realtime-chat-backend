const pool = require("../config/db");

exports.getMessages = async (req, res) => {
  const senderId = req.user.id;
  const receiverId = req.params.receiverId;

  const messages = await pool.query(
    `SELECT * FROM messages
     WHERE (sender_id=$1 AND receiver_id=$2)
     OR (sender_id=$2 AND receiver_id=$1)
     ORDER BY created_at`,
    [senderId, receiverId]
  );

  res.json(messages.rows);
};
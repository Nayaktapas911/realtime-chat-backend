const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { getMessages } = require("../controllers/chatController");

router.get("/:receiverId", auth, getMessages);

module.exports = router;
// controllers/chatController.js
const ChatMessage = require('../models/ChatMessage');

const getMessages = async (req, res) => {
  try {
    const messages = await ChatMessage.find();
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getMessages };

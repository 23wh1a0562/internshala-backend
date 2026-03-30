const express = require("express");
const router = express.Router();
const Chat = require("../Model/Chat");

// Get or create chat between two users
router.get("/:userEmail1/:userEmail2", async (req, res) => {
  try {
    const { userEmail1, userEmail2 } = req.params;
    
    // Find chat with both participants (order doesn't matter)
    const chat = await Chat.findOne({
      participants: { $all: [userEmail1, userEmail2], $size: 2 }
    });

    if (chat) {
      res.json(chat);
    } else {
      // Create new chat if not exists
      const newChat = new Chat({
        participants: [userEmail1, userEmail2],
        messages: []
      });
      await newChat.save();
      res.json(newChat);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to get chat" });
  }
});

// Send message
router.post("/send", async (req, res) => {
  try {
    const { userEmail1, userEmail2, senderEmail, senderName, content, type, postId } = req.body;
    
    // Find chat between users
    const chat = await Chat.findOne({
      participants: { $all: [userEmail1, userEmail2], $size: 2 }
    });

    if (!chat) {
      return res.status(404).json({ error: "Chat not found" });
    }

    // Add new message
    const newMessage = {
      senderEmail,
      senderName,
      content,
      type: type || 'text',
      timestamp: new Date(),
    };

    if (postId) {
      newMessage.postId = postId;
    }

    chat.messages.push(newMessage);
    chat.updatedAt = new Date();
    await chat.save();

    res.json(chat);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to send message" });
  }
});

// Get unread message counts for a user
router.get("/unread/:userEmail", async (req, res) => {
  try {
    const { userEmail } = req.params;
    
    // Find all chats where user is a participant
    const chats = await Chat.find({
      participants: userEmail
    });

    const unreadCounts = {};
    
    chats.forEach(chat => {
      // Find the other participant
      const otherParticipant = chat.participants.find(p => p !== userEmail);
      
      if (otherParticipant) {
        // Count unread messages (messages not sent by current user AND not read by current user)
        const unreadMessages = chat.messages.filter(msg => 
          msg.senderEmail !== userEmail && 
          !msg.readBy.some(read => read === userEmail)
        );
        
        unreadCounts[otherParticipant] = unreadMessages.length;
      }
    });

    res.json(unreadCounts);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to get unread counts" });
  }
});

// Mark messages as read
router.post("/read/:userEmail1/:userEmail2", async (req, res) => {
  try {
    const { userEmail1, userEmail2 } = req.params;
    
    // Find chat between users
    const chat = await Chat.findOne({
      participants: { $all: [userEmail1, userEmail2], $size: 2 }
    });

    if (!chat) {
      return res.status(404).json({ error: "Chat not found" });
    }

    // Mark all messages from other user as read by current user
    chat.messages.forEach(msg => {
      if (msg.senderEmail === userEmail2) {
        if (!msg.readBy) {
          msg.readBy = [];
        }
        if (!msg.readBy.includes(userEmail1)) {
          msg.readBy.push(userEmail1);
        }
      }
    });

    await chat.save();
    res.json({ message: "Messages marked as read" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to mark messages as read" });
  }
});

module.exports = router;

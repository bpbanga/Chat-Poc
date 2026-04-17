// Mongo Shell script

use chatdb

db.createCollection("messages")

db.messages.insertMany([
  {
    sender: "user1",
    content: "Bonjour",
    timestamp: new Date()
  },
  {
    sender: "support",
    content: "Bonjour, comment puis-je vous aider ?",
    timestamp: new Date()
  }
])
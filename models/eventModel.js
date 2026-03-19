const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  userInput: String,
  venueName: String,
  location: String,
  estimatedCost: String,
  reason: String,
  highlights: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Event", EventSchema);
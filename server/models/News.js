const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: String, required: true }, // Store formatted date like "YYYY-MM-DD"
});

module.exports = mongoose.model('News', newsSchema);
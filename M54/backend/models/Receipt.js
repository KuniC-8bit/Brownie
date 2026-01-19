const mongoose = require('mongoose');

const receiptSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true
  },
  filepath: {
    type: String,
    required: true
  },
  mimeType: {
    type: String,
    required: true
  },
  filesize: {
    type: Number,
    required: true
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Transaction'
  },
  extractedData: {
    vendor: String,
    total: Number,
    date: Date,
    items: [{
      name: String,
      price: Number,
      quantity: Number
    }],
    confidence: Number
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  },
  processedAt: {
    type: Date
  },
  ocrStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  }
});

module.exports = mongoose.model('Receipt', receiptSchema);

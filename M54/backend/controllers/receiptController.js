const Receipt = require('../models/Receipt');
const fs = require('fs');
const path = require('path');

exports.getAllReceipts = async (req, res) => {
  try {
    const { status, limit = 50, skip = 0 } = req.query;
    
    let filter = {};
    if (status) filter.ocrStatus = status;

    const receipts = await Receipt.find(filter)
      .populate('transaction')
      .sort({ uploadedAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Receipt.countDocuments(filter);

    res.json({
      success: true,
      data: receipts,
      total,
      page: Math.ceil(skip / limit) + 1
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.uploadReceipt = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const newReceipt = new Receipt({
      filename: req.file.originalname,
      filepath: req.file.path,
      mimeType: req.file.mimetype,
      filesize: req.file.size,
      ocrStatus: 'pending'
    });

    const savedReceipt = await newReceipt.save();

    // Trigger OCR processing asynchronously
    processOCR(savedReceipt._id).catch(err => console.error('OCR Error:', err));

    res.status(201).json({ success: true, data: savedReceipt, message: 'Receipt uploaded successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getReceiptById = async (req, res) => {
  try {
    const receipt = await Receipt.findById(req.params.id).populate('transaction');
    
    if (!receipt) {
      return res.status(404).json({ success: false, message: 'Receipt not found' });
    }
    
    res.json({ success: true, data: receipt });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteReceipt = async (req, res) => {
  try {
    const receipt = await Receipt.findByIdAndDelete(req.params.id);

    if (!receipt) {
      return res.status(404).json({ success: false, message: 'Receipt not found' });
    }

    // Delete file if exists
    if (receipt.filepath && fs.existsSync(receipt.filepath)) {
      fs.unlinkSync(receipt.filepath);
    }

    res.json({ success: true, message: 'Receipt deleted', data: receipt });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Mock OCR processing function
async function processOCR(receiptId) {
  try {
    const receipt = await Receipt.findById(receiptId);
    if (!receipt) return;

    receipt.ocrStatus = 'processing';
    await receipt.save();

    // Simulate OCR extraction (replace with actual OCR library like Tesseract)
    receipt.extractedData = {
      vendor: 'Sample Store',
      total: 299.99,
      date: new Date(),
      items: [
        { name: 'Item 1', price: 100, quantity: 1 },
        { name: 'Item 2', price: 99.99, quantity: 2 }
      ],
      confidence: 0.92
    };

    receipt.ocrStatus = 'completed';
    receipt.processedAt = new Date();
    await receipt.save();
  } catch (error) {
    const receipt = await Receipt.findById(receiptId);
    if (receipt) {
      receipt.ocrStatus = 'failed';
      await receipt.save();
    }
    console.error('OCR processing error:', error);
  }
}

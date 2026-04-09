const express = require('express');
const router = express.Router();
const Quote = require('../models/Quote');
const RFQ = require('../models/RFQ');
const Vendor = require('../models/Vendor');
const { protect, authorize } = require('../middleware/auth');
const { extractQuoteData, compareQuotes, generateInsights, generateChatResponse } = require('../services/aiService');
const { parseFile } = require('../services/fileParser');
const fs = require('fs');

// @route   POST /api/ai/analyze-quotes
// @desc    Analyze a specific quote using AI
// @access  Private/PM
router.post('/analyze-quotes', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const { quoteId } = req.body;
        const quote = await Quote.findById(quoteId);

        if (!quote) return res.status(404).json({ message: 'Quote not found' });
        if (!quote.originalFile) return res.status(400).json({ message: 'No file associated with this quote' });

        // Mocking mimetype based on extension for simplicity
        const ext = quote.originalFile.split('.').pop().toLowerCase();
        let mimetype = 'text/plain';
        if (ext === 'pdf') mimetype = 'application/pdf';
        if (ext === 'xlsx') mimetype = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

        const textContent = await parseFile(quote.originalFile, mimetype);
        const extracted = await extractQuoteData(textContent);

        quote.price = extracted.price;
        quote.deliveryTime = extracted.deliveryTime;
        quote.extractedData = extracted.extractedData;
        quote.status = 'analyzed';
        
        await quote.save();

        res.json({ message: 'Quote analyzed successfully', quote });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/ai/recommend-vendor
// @desc    Compare quotes for an RFQ and recommend vendor
// @access  Private/PM
router.post('/recommend-vendor', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const { rfqId } = req.body;

        const quotes = await Quote.find({ rfqId, status: 'analyzed' }).populate('vendorId', 'name rating');
        
        if (quotes.length < 2) {
            return res.status(400).json({ message: 'Need at least 2 analyzed quotes to make a recommendation' });
        }

        // Map data for AI
        const quotesData = quotes.map(q => ({
            quoteId: q._id,
            vendorId: q.vendorId._id,
            vendorName: q.vendorId.name,
            vendorRating: q.vendorId.rating,
            price: q.price,
            deliveryTime: q.deliveryTime,
            terms: q.extractedData
        }));

        const recommendation = await compareQuotes(quotesData);
        
        res.json(recommendation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/ai/insights
// @desc    Get general procurement insights
// @access  Private
router.post('/insights', protect, async (req, res) => {
    try {
        // In real app, fetch historical spend data here
        const insights = await generateInsights({ /* mock data payload */ });
        res.json(insights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/ai/chat
// @desc    Chat with the AI assistant
// @access  Private
router.post('/chat', protect, async (req, res) => {
    try {
        const { history } = req.body;
        const responseText = await generateChatResponse(history);
        res.json({ message: responseText });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

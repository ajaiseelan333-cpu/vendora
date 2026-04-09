const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Quote = require('../models/Quote');
const { protect, authorize } = require('../middleware/auth');

// Multer storage config
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /pdf|xlsx|xls|doc|docx/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        
        if (extname) {
            return cb(null, true);
        } else {
            cb('Documents only!');
        }
    }
});

// @route   POST /api/quotes/upload
// @desc    Upload quote file
// @access  Private
router.post('/upload', protect, upload.single('quoteFile'), async (req, res) => {
    try {
        const { vendorId, rfqId } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a file' });
        }

        const quote = new Quote({
            vendorId,
            rfqId,
            originalFile: req.file.path,
            status: 'pending'
        });

        const createdQuote = await quote.save();
        res.status(201).json(createdQuote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/quotes
// @desc    Get all quotes
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const quotes = await Quote.find({})
            .populate('vendorId', 'name')
            .populate('rfqId', 'title');
        res.json(quotes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/quotes/rfq/:rfqId
// @desc    Get quotes for an RFQ
// @access  Private
router.get('/rfq/:rfqId', protect, async (req, res) => {
    try {
        const quotes = await Quote.find({ rfqId: req.params.rfqId })
            .populate('vendorId', 'name rating')
            .populate('rfqId', 'title description');
        res.json(quotes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

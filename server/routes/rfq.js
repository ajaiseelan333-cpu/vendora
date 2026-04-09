const express = require('express');
const router = express.Router();
const RFQ = require('../models/RFQ');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/rfq
// @desc    Get all RFQs
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const rfqs = await RFQ.find({}).populate('vendors', 'name status').populate('createdBy', 'name');
        res.json(rfqs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/rfq/:id
// @desc    Get RFQ by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const rfq = await RFQ.findById(req.params.id)
            .populate('vendors', 'name contact.email rating target status')
            .populate('createdBy', 'name email');
            
        if (rfq) {
            res.json(rfq);
        } else {
            res.status(404).json({ message: 'RFQ not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/rfq
// @desc    Create new RFQ
// @access  Private/PM
router.post('/', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const { title, description, items, deadline, vendors } = req.body;

        const rfq = new RFQ({
            title,
            description,
            items,
            deadline,
            vendors,
            createdBy: req.user._id,
            status: vendors && vendors.length > 0 ? 'sent' : 'draft'
        });

        const createdRfq = await rfq.save();
        res.status(201).json(createdRfq);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/rfq/:id
// @desc    Update RFQ
// @access  Private/PM
router.put('/:id', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const rfq = await RFQ.findById(req.params.id);

        if (rfq) {
            rfq.title = req.body.title || rfq.title;
            rfq.description = req.body.description || rfq.description;
            rfq.items = req.body.items || rfq.items;
            rfq.deadline = req.body.deadline || rfq.deadline;
            rfq.status = req.body.status || rfq.status;
            
            if (req.body.vendors) {
                rfq.vendors = req.body.vendors;
            }

            const updatedRfq = await rfq.save();
            res.json(updatedRfq);
        } else {
            res.status(404).json({ message: 'RFQ not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;

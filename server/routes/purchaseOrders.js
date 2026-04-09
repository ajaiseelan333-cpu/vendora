const express = require('express');
const router = express.Router();
const PurchaseOrder = require('../models/PurchaseOrder');
const RFQ = require('../models/RFQ');
const Quote = require('../models/Quote');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/purchase-orders
// @desc    Get all purchase orders
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const pos = await PurchaseOrder.find({})
            .populate('vendorId', 'name contact')
            .populate('rfqId', 'title')
            .populate('createdBy', 'name')
            .populate('approvedBy', 'name');
        res.json(pos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/purchase-orders
// @desc    Create PO from a Quote or manually
// @access  Private/PM
router.post('/', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const { rfqId, vendorId, quoteId, items, totalAmount } = req.body;

        const po = new PurchaseOrder({
            rfqId,
            vendorId,
            quoteId,
            items,
            totalAmount,
            createdBy: req.user._id,
            status: 'pending_approval' // Automatically send for approval
        });

        const createdPO = await po.save();
        
        // Optionally update the RFQ status to Awarded if created from Quote
        if (rfqId && quoteId) {
            await RFQ.findByIdAndUpdate(rfqId, { status: 'awarded' });
            await Quote.findByIdAndUpdate(quoteId, { status: 'selected' });
        }

        res.status(201).json(createdPO);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/purchase-orders/:id/approve
// @desc    Approve or reject a PO
// @access  Private/Admin
router.put('/:id/approve', protect, authorize('admin', 'finance'), async (req, res) => {
    try {
        const { status } = req.body; // 'approved' or 'rejected'
        const po = await PurchaseOrder.findById(req.params.id);

        if (!po) {
            return res.status(404).json({ message: 'Purchase Order not found' });
        }

        if (po.status !== 'pending_approval') {
            return res.status(400).json({ message: 'PO is not pending approval' });
        }

        po.status = status;
        po.approvedBy = req.user._id;

        const updatedPO = await po.save();
        res.json(updatedPO);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/finance/transactions
// @desc    Get all transactions
// @access  Private/Finance
router.get('/transactions', protect, authorize('admin', 'finance'), async (req, res) => {
    try {
        const transactions = await Transaction.find({})
            .populate('vendorId', 'name')
            .populate('purchaseOrderId', 'status amounts')
            .sort('-createdAt');
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/finance/transactions
// @desc    Record a new transaction
// @access  Private/Finance
router.post('/transactions', protect, authorize('admin', 'finance'), async (req, res) => {
    try {
        const { vendorId, purchaseOrderId, amount, type, status, dueDate, budgetCategory } = req.body;

        const transaction = new Transaction({
            vendorId,
            purchaseOrderId,
            amount,
            type,
            status: status || 'pending',
            dueDate,
            budgetCategory
        });

        if (status === 'paid') {
            transaction.paidDate = Date.now();
        }

        const createdTransaction = await transaction.save();
        res.status(201).json(createdTransaction);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   GET /api/finance/budget-summary
// @desc    Get summary of budget and expenses
// @access  Private/Finance
router.get('/budget-summary', protect, authorize('admin', 'finance'), async (req, res) => {
    try {
        // Simple aggregation for MVP
        const pipeline = [
            {
                $group: {
                    _id: '$status',
                    totalAmount: { $sum: '$amount' },
                    count: { $sum: 1 }
                }
            }
        ];
        
        const summary = await Transaction.aggregate(pipeline);
        res.json(summary);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

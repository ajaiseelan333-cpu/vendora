const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');
const PurchaseOrder = require('../models/PurchaseOrder');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/inventory
// @desc    Get all inventory items
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const inventory = await Inventory.find({}).populate('purchaseOrderId', 'vendorId');
        res.json(inventory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/inventory/:id
// @desc    Update stock manually
// @access  Private/PM
router.put('/:id', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const { quantity, action } = req.body; // action: 'add' | 'subtract' | 'set'
        const item = await Inventory.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        if (action === 'add') {
            item.quantity += quantity;
        } else if (action === 'subtract') {
            item.quantity -= quantity;
            if (item.quantity < 0) item.quantity = 0;
        } else if (action === 'set') {
            item.quantity = quantity;
        }

        const updatedItem = await item.save();
        res.json(updatedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   POST /api/inventory/receive/:poId
// @desc    Receive inventory from a completed PO
// @access  Private/PM
router.post('/receive/:poId', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const po = await PurchaseOrder.findById(req.params.poId);
        if (!po) return res.status(404).json({ message: 'PO not found' });
        if (po.status !== 'approved') return res.status(400).json({ message: 'PO is not approved yet' });

        // Iterate through PO items and update or create inventory records
        // Simple logic for MVP: just add items based on name (in a real system we'd use SKU/Product IDs)
        const addedItems = [];

        for (let poItem of po.items) {
            let item = await Inventory.findOne({ itemName: poItem.name });
            
            if (item) {
                item.quantity += poItem.quantity;
                item.lastPurchasePrice = poItem.unitPrice;
                item.purchaseOrderId = po._id;
                await item.save();
                addedItems.push(item);
            } else {
                // Generate a random SKU for MVP
                const newSku = `SKU-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
                const newItem = new Inventory({
                    itemName: poItem.name,
                    sku: newSku,
                    quantity: poItem.quantity,
                    lastPurchasePrice: poItem.unitPrice,
                    purchaseOrderId: po._id
                });
                await newItem.save();
                addedItems.push(newItem);
            }
        }

        po.status = 'completed'; // mark PO as received/completed
        await po.save();

        res.json({ message: 'Inventory received', items: addedItems });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;

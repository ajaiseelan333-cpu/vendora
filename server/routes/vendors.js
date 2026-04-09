const express = require('express');
const router = express.Router();
const Vendor = require('../models/Vendor');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/vendors
// @desc    Get all vendors
// @access  Public (or semi-private depending on rules)
router.get('/', async (req, res) => {
    try {
        const vendors = await Vendor.find({});
        res.json(vendors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/vendors/:id
// @desc    Get vendor by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const vendor = await Vendor.findById(req.params.id);
        if (vendor) {
            res.json(vendor);
        } else {
            res.status(404).json({ message: 'Vendor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/vendors
// @desc    Add a new vendor
// @access  Private/Admin/PM
router.post('/', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const { name, contact, category, status, rating } = req.body;
        
        const vendorData = { name, contact, category };
        if (status) vendorData.status = status;
        if (rating) vendorData.rating = rating;

        const vendor = new Vendor(vendorData);
        const createdVendor = await vendor.save();
        res.status(201).json(createdVendor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/vendors/:id
// @desc    Update vendor
// @access  Private/Admin/PM
router.put('/:id', protect, authorize('admin', 'procurement_manager'), async (req, res) => {
    try {
        const vendor = await Vendor.findById(req.params.id);

        if (vendor) {
            vendor.name = req.body.name || vendor.name;
            vendor.contact = req.body.contact || vendor.contact;
            vendor.category = req.body.category || vendor.category;
            vendor.status = req.body.status || vendor.status;
            
            if (req.body.rating) {
                vendor.rating = { ...vendor.rating, ...req.body.rating };
            }

            const updatedVendor = await vendor.save();
            res.json(updatedVendor);
        } else {
            res.status(404).json({ message: 'Vendor not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   DELETE /api/vendors/:id
// @desc    Delete vendor
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const vendor = await Vendor.findById(req.params.id);

        if (vendor) {
            await vendor.deleteOne();
            res.json({ message: 'Vendor removed' });
        } else {
            res.status(404).json({ message: 'Vendor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

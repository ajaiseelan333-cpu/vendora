const mongoose = require('mongoose');

const rfqSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    items: [{
        name: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
        specifications: { type: String }
    }],
    deadline: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['draft', 'sent', 'closed', 'awarded'],
        default: 'draft'
    },
    vendors: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vendor'
    }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

const RFQ = mongoose.model('RFQ', rfqSchema);
module.exports = RFQ;

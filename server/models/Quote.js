const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
    vendorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vendor',
        required: true
    },
    rfqId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RFQ',
        required: true
    },
    price: {
        type: Number
    },
    deliveryTime: {
        type: Number // in days
    },
    qualityScore: {
        type: Number
    },
    extractedData: {
        type: Object // Flexible structure for AI extracted data
    },
    originalFile: {
        type: String // Path to uploaded file
    },
    status: {
        type: String,
        enum: ['pending', 'analyzed', 'selected', 'rejected'],
        default: 'pending'
    }
}, { timestamps: true });

const Quote = mongoose.model('Quote', quoteSchema);
module.exports = Quote;

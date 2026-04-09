const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    contact: {
        email: { type: String, required: true },
        phone: { type: String },
        address: { type: String }
    },
    rating: {
        price: { type: Number, default: 0, min: 0, max: 10 },
        quality: { type: Number, default: 0, min: 0, max: 10 },
        delivery: { type: Number, default: 0, min: 0, max: 10 },
        overall: { type: Number, default: 0, min: 0, max: 10 }
    },
    category: {
        type: String,
        required: true
    },
    history: [{
        orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'PurchaseOrder' },
        date: { type: Date, default: Date.now },
        amount: { type: Number },
        notes: { type: String }
    }],
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    }
}, { timestamps: true });

// Calculate overall rating before save if partial ratings change
vendorSchema.pre('save', function(next) {
    if (this.isModified('rating.price') || this.isModified('rating.quality') || this.isModified('rating.delivery')) {
        this.rating.overall = (this.rating.price + this.rating.quality + this.rating.delivery) / 3;
    }
    next();
});

const Vendor = mongoose.model('Vendor', vendorSchema);
module.exports = Vendor;

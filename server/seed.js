const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Vendor = require('./models/Vendor');
const RFQ = require('./models/RFQ');
const Quote = require('./models/Quote');
const PurchaseOrder = require('./models/PurchaseOrder');
const Inventory = require('./models/Inventory');
const Transaction = require('./models/Transaction');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected to seed data...');
    } catch (error) {
        console.error('Connection failed', error);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        await User.deleteMany();
        await Vendor.deleteMany();
        await RFQ.deleteMany();
        // Clear other collections as needed

        const createdUsers = await User.create([
            { name: 'Admin User', email: 'admin@smartprocure.com', password: 'password123', role: 'admin' },
            { name: 'John Planner', email: 'pm@smartprocure.com', password: 'password123', role: 'procurement_manager' }
        ]);

        const adminId = createdUsers[0]._id;

        const createdVendors = await Vendor.create([
            {
                name: 'Global Tech Supplies',
                contact: { email: 'sales@globaltech.com', phone: '123-456-7890' },
                category: 'Hardware',
                rating: { price: 8, quality: 9, delivery: 8, overall: 8.3 }
            },
            {
                name: 'Apex Manufacturing',
                contact: { email: 'sales@apex.com', phone: '098-765-4321' },
                category: 'Equipment',
                rating: { price: 9, quality: 7, delivery: 9, overall: 8.3 }
            }
        ]);

        await RFQ.create([
            {
                title: 'Q3 Office Laptops',
                description: '50 high performance laptops',
                items: [{ name: 'Pro Laptops 15"', quantity: 50 }],
                deadline: new Date('2023-10-15'),
                status: 'sent',
                vendors: [createdVendors[0]._id, createdVendors[1]._id],
                createdBy: adminId
            }
        ]);

        console.log('Data Imported successfully');
        process.exit();
    } catch (error) {
        console.error('Error importing data:', error);
        process.exit(1);
    }
};

connectDB().then(importData);

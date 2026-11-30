// Mongoose Model for Hardware Directory Item
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Item name is required'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Processor (CPU)', 'Graphics Card (GPU)', 'Memory (RAM)', 'Storage', 'Monitor', 'Peripherals']
    },
    manufacturer: {
        type: String,
        required: [true, 'Manufacturer is required'],
        trim: true
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price must be a positive number']
    },
    status: {
        type: String,
        required: true,
        enum: ['In Stock', 'In Use', 'Backordered'],
        default: 'In Stock'
    },
    description: {
        type: String,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Item', itemSchema);

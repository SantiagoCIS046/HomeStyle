import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    customerName: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['REVISADO', 'EMPACADO', 'ENVIADO', 'ENTREGADO'],
        default: 'REVISADO'
    },
    items: {
        type: Array,
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    dates: {
        revisado: String,
        empacado: String,
        enviado: String,
        entregado: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Order', orderSchema);

import mongoose from 'mongoose';

const collectionSchema = new mongoose.Schema({
    id: {
        type: Number
    },
    ref: {
        type: String,
        required: true
    },
    tag: {
        type: String,
        default: 'URBAN_CHAOS'
    },
    name: {
        type: String,
        required: true,
        uppercase: true
    },
    desc: {
        type: String,
        default: ''
    },
    imageUrl: {
        type: String,
        default: ''
    },
    image: {
        type: String,
        default: ''
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    publishedAt: {
        type: Date,
        default: () => new Date(Date.now() + 24 * 60 * 60 * 1000)
    },
    specs: {
        type: Object,
        default: {}
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Collection', collectionSchema);

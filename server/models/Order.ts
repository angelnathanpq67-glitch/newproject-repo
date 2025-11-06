import { Schema, model, Document } from 'mongoose';
import { Order, CartItem } from '../../types';

const CartItemSchema = new Schema<CartItem>({
    id: { type: String, required: true }, // This will be the MenuItem's id
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    category: { type: String, required: true },
    quantity: { type: Number, required: true },
}, { _id: false });

// FIX: Removed generic <Order> as it conflicts with mongoose's internal Document type.
const OrderSchema = new Schema({
    items: [CartItemSchema],
    status: { type: String, enum: ['pending', 'preparing', 'ready', 'completed'], required: true },
    createdAt: { type: Number, default: Date.now },
    total: { type: Number, required: true },
    orderType: { type: String, enum: ['dine-in', 'take-out'], required: true },
    tableNumber: { type: String },
    roomNumber: { type: String },
});

// Replace _id with id for frontend compatibility
OrderSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    // FIX: Explicitly type `ret` as `any` to allow adding the `id` property.
    transform: function (doc, ret: any) {
        // FIX: Convert ObjectId to string to match the 'id: string' type.
        ret.id = ret._id.toString();
        delete ret._id;
    }
});

export const OrderModel = model<Order & Document>('Order', OrderSchema);
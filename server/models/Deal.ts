import { Schema, model, Document } from 'mongoose';
import { Deal } from '../../types';

// FIX: Removed generic <Deal> as it conflicts with mongoose's internal Document type.
const DealSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
});

// Replace _id with id for frontend compatibility
DealSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    // FIX: Explicitly type `ret` as `any` to allow adding the `id` property.
    transform: function (doc, ret: any) {
        // FIX: Convert ObjectId to string to match the 'id: string' type.
        ret.id = ret._id.toString();
        delete ret._id;
    }
});

export const DealModel = model<Deal & Document>('Deal', DealSchema);
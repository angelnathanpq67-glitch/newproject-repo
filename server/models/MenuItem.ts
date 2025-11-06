import { Schema, model, Document } from 'mongoose';
import { MenuItem } from '../../types';

// FIX: Removed generic <MenuItem> as it conflicts with mongoose's internal Document type.
// The schema describes the shape of the data, not the final hydrated document with virtuals.
const MenuItemSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    category: { type: String, required: true },
});

// Replace _id with id for frontend compatibility
MenuItemSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    // FIX: Explicitly type `ret` as `any` to allow adding the `id` property.
    transform: function (doc, ret: any) {
        // FIX: Convert ObjectId to string to match the 'id: string' type.
        ret.id = ret._id.toString();
        delete ret._id;
    }
});

// FIX: The model is correctly typed with MenuItem & Document.
export const MenuItemModel = model<MenuItem & Document>('MenuItem', MenuItemSchema);
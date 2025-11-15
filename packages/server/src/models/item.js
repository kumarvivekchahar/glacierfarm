import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Item = mongoose.model('Item', ItemSchema);











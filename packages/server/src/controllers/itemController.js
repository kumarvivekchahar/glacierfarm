import { Item } from '../models/item.js';
import { validateItemPayload } from '@app/shared/index.js';

export async function listItems(req, res, next) {
  try {
    const items = await Item.find().sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (e) {
    next(e);
  }
}

export async function getItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) {
    next(e);
  }
}

export async function createItem(req, res, next) {
  try {
    const error = validateItemPayload(req.body);
    if (error) return res.status(400).json({ message: error });
    const created = await Item.create({ name: req.body.name, description: req.body.description || '' });
    res.status(201).json(created);
  } catch (e) {
    next(e);
  }
}

export async function updateItem(req, res, next) {
  try {
    const error = validateItemPayload(req.body);
    if (error) return res.status(400).json({ message: error });
    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name, description: req.body.description || '' },
      { new: true }
    ).lean();
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) {
    next(e);
  }
}

export async function deleteItem(req, res, next) {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}











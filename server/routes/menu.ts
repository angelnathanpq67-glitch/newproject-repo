import { Router } from 'express';
import { MenuItemModel } from '../models/MenuItem';

const router = Router();

// GET all menu items
router.get('/', async (req, res) => {
    try {
        const items = await MenuItemModel.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching menu items', error });
    }
});

// POST a new menu item
router.post('/', async (req, res) => {
    try {
        const newItem = new MenuItemModel(req.body);
        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (error) {
        res.status(400).json({ message: 'Error adding menu item', error });
    }
});

// PUT to update a menu item
router.put('/:id', async (req, res) => {
    try {
        const updatedItem = await MenuItemModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } // returns the new version of the document
        );
        if (!updatedItem) {
            return res.status(404).json({ message: 'Menu item not found' });
        }
        res.json(updatedItem);
    } catch (error) {
        res.status(400).json({ message: 'Error updating menu item', error });
    }
});

// DELETE a menu item
router.delete('/:id', async (req, res) => {
    try {
        const deletedItem = await MenuItemModel.findByIdAndDelete(req.params.id);
        if (!deletedItem) {
            return res.status(404).json({ message: 'Menu item not found' });
        }
        res.json({ message: 'Menu item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting menu item', error });
    }
});

export default router;
import { Router } from 'express';
import { DealModel } from '../models/Deal';

const router = Router();

// GET all deals
router.get('/', async (req, res) => {
    try {
        const deals = await DealModel.find();
        res.json(deals);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching deals', error });
    }
});

// POST a new deal
router.post('/', async (req, res) => {
    try {
        const newDeal = new DealModel(req.body);
        const savedDeal = await newDeal.save();
        res.status(201).json(savedDeal);
    } catch (error) {
        res.status(400).json({ message: 'Error adding deal', error });
    }
});

// DELETE a deal
router.delete('/:id', async (req, res) => {
    try {
        const deletedDeal = await DealModel.findByIdAndDelete(req.params.id);
        if (!deletedDeal) {
            return res.status(404).json({ message: 'Deal not found' });
        }
        res.json({ message: 'Deal deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting deal', error });
    }
});

export default router;

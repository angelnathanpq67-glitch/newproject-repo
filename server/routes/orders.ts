import { Router } from 'express';
import { OrderModel } from '../models/Order';

const router = Router();

// GET all orders
router.get('/', async (req, res) => {
    try {
        const orders = await OrderModel.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }
});

// POST a new order
router.post('/', async (req, res) => {
    try {
        const newOrder = new OrderModel(req.body);
        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        res.status(400).json({ message: 'Error placing order', error });
    }
});

// PATCH to update order status
router.patch('/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const updatedOrder = await OrderModel.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!updatedOrder) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: 'Error updating order status', error });
    }
});

export default router;

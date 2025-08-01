import { Router } from 'express';

const router = Router();

// GET /products
router.get('/', (req, res) => {
  res.json([{ id: 1, name: "Laptop", price: 999 }]);
});

// POST /products
router.post('/', (req, res) => {
  console.log(req.body); // Log the incoming data
  res.status(201).json({ message: "Product created!" });
});

export default router;

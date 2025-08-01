import express from 'express';
import productsRoutes from './routes/products.routes';
import cors from 'cors';

const app = express();
const PORT = 3000;


// Middleware to parse JSON
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173' // Allows frontend access
}));

// Link the router

app.use('/products', productsRoutes);

app.get('/test', (req, res) => {
  res.json({ message: "Backend connected!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


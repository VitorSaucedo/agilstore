import express from 'express';
import cors from 'cors';
import productRoutes from './routes/productRoutes.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Agrupamento de rotas
app.use('/api/produtos', productRoutes);

app.listen(PORT, () => {
    console.log(`🚀 AgilStore API rodando em http://localhost:${PORT}`);
});
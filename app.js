import express from 'express';
import cors from 'cors';
import ProdutosRoutes from './routes/product.routes.js'
import errorHandler from './middlewares/errorHandler.js';
import CategoryRotes from './routes/category.routes.js'

const app = express();
app.use(express.json())

// htt://localhost:3000/produtos
app.use("/produtos", ProdutosRoutes);
app.use("/categorias", CategoryRotes)
app.use(errorHandler);
app.use(cors())
app.use(express.json())


export default app
import express from 'express';  
const app = express();
import cors from 'cors';
import dotenv from 'dotenv';
import productRouter from './routes/product.routes.js';
import { connectDB } from "./config/mongodb.js";
import authRouter from './routes/auth.routes.js';

dotenv.config();


app.use(cors());
app.use(express.json());
// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 3000;
app.use('/', authRouter);
app.use('/api',productRouter)

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
import express from 'express';
import cors from 'cors';
import "dotenv/config";
import userRoutes from './routes/userRoutes.js';
import connectDB from './configs/db.js';
import resumeRoutes from './routes/resumeRoutes.js';
import aiRouter from './routes/aiRouter.js';

const app = express();
const PORT = process.env.PORT || 5000;

await connectDB();  

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello from the server!');
});
app.use('/api/users', userRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/ai', aiRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

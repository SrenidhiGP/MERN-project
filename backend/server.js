import express from 'express';
import cors from 'cors';
import ConnectDB from './config/db.js';
import adminRouter from './routes/adminRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Connect MongoDB
ConnectDB();

// Middleware
app.use(express.json());
app.use(cors());

// Test Routes
app.get('/', (req, res) => {
    res.send('Backend Working');
});

app.get('/test', (req, res) => {
    res.json({ message: 'Server is working' });
});

// Admin Routes
app.use('/admin', adminRouter);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import domainRoutes from './routes/domainRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet());
app.use(cors({
    origin: true, // During development/initial deployment, allow all for testing
    // After deployment, the user should change this to their specific Netlify domain:
    // origin: ['https://your-site-name.netlify.app', 'http://localhost:5173']
    methods: ['GET', 'POST'],
    credentials: true
}));
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: { error: 'Too many requests, please try again later.' }
});
app.use('/api/', limiter);

// Routes
app.use('/api/domain', domainRoutes);

// Root Route
app.get('/', (req, res) => {
    res.send('Domain Availability Checker API is running...');
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong on the server!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

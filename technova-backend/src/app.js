const express = require('express');
const cors = require('cors');
const dns = require('dns');
require('dotenv').config();

// Force IPv4 for all network requests to avoid ENETUNREACH on environments like Render
dns.setDefaultResultOrder('ipv4first');
const apiRoutes = require('./routes/api');

const app = express();

// CORS Configuration
const allowedOrigins = [process.env.FRONTEND_URL, 'http://localhost:5173'];
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    }
}));

app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.status(200).send('Technova Backend is live!');
});
app.use('/api', apiRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).send('Backend is running smoothly!');
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

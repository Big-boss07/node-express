
// Import required modules
const express = require('express');
require('dotenv').config();

// Create Express application
const app = express();

// Middleware: Parse incoming JSON data
app.use(express.json());

// Custom middleware: Log every request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Serve static files from public folder
app.use(express.static('public'));

// GET / - Homepage
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// POST /user - Accept name and email
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Check for missing data
    if (!name || !email) {
        return res.status(400).json({
            error: 'Name and email are required'
        });
    }

    // Send successful response
    res.status(200).json({
        message: `Hello, ${name}!`,
        email: email
    });
});

// GET /user/:id - Get user profile
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;

    res.json({
        message: `User ${userId} profile`
    });
});

// Handle routes that do not exist
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

// General error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        error: 'Internal Server Error'
    });
});

// Get port from .env
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

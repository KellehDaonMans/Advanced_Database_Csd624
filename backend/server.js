
const express = require('express');
const cors = require('cors');
const path = require('path');

// Load environment variables from backend/.env
require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// API routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/students', require('./routes/students'));
app.use('/api/departments', require('./routes/departments'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/enrolments', require('./routes/enrolments'));
app.use('/api/grades', require('./routes/grades'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/library', require('./routes/library'));
app.use('/api/fees', require('./routes/fees'));

// Preserve this route if your lecturers.js file exists
// app.use('/api/lecturers', require('./routes/lecturers'));

// Global error handler
app.use((err, req, res, next) => {
    console.error('Application error:', err.message);

    res.status(500).json({
        error: 'Internal server error'
    });
});

// Server port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`SMS Server running on http://localhost:${PORT}`);
});

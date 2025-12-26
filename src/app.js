const express = require('express');
const homeRoutes = require('./routes/homeRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const contactRoutes = require('./routes/contactRoutes');
const dataRoutes = require('./routes/dataRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const BASE_PATH = '/api/v1';

app.use(`${BASE_PATH}/`, homeRoutes);
app.use(`${BASE_PATH}/about`, aboutRoutes);
app.use(`${BASE_PATH}/contact`, contactRoutes);
app.use(`${BASE_PATH}/data`, dataRoutes);
app.use(`${BASE_PATH}/api`, apiRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found",
        status: "error",
        error: `The requested route ${req.originalUrl} does not exist`,
        availableRoutes: [
            `${BASE_PATH}/ - Welcome message`,
            `${BASE_PATH}/about - About information`,
            `${BASE_PATH}/contact - Contact details`,
            `${BASE_PATH}/data - Dynamic data with greeting and time`,
            `${BASE_PATH}/api/echo - POST endpoint to echo JSON data`
        ]
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: "Internal server error",
        status: "error",
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong!'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}${BASE_PATH}`);
    console.log(`📁 Base path: ${BASE_PATH}`);
    console.log(`📋 Available endpoints:`);
    console.log(`   GET  ${BASE_PATH}/ - Welcome message`);
    console.log(`   GET  ${BASE_PATH}/about - About information`);
    console.log(`   GET  ${BASE_PATH}/contact - Contact details`);
    console.log(`   GET  ${BASE_PATH}/data - Dynamic data endpoint`);
    console.log(`   POST ${BASE_PATH}/api/echo - Echo JSON data`);
});

const express = require('express');
const router = express.Router();
const { validateRequest, handleJsonInput } = require('../controllers/apiController');

router.post('/echo', validateRequest, handleJsonInput);

module.exports = router;

const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/summary', reportController.getSummary);
router.get('/by-category', reportController.getExpensesByCategory);
router.get('/monthly', reportController.getMonthlyReport);

module.exports = router;

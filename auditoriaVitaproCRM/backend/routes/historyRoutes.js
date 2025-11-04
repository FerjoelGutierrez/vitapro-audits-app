const express = require('express');
const controller = require('../controllers/historyController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', controller.list);
router.get('/export', controller.exportHistory);

module.exports = router;

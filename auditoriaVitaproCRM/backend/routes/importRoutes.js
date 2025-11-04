const express = require('express');
const upload = require('../middleware/uploadMiddleware');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');
const controller = require('../controllers/importController');

const router = express.Router();

router.use(authenticate, authorizeRoles('Administrador'));

router.post('/auditores', upload.single('archivo'), controller.importAuditores);
router.post('/programadores', upload.single('archivo'), controller.importProgramadores);
router.post('/igp', upload.single('archivo'), controller.importIgp);
router.post('/subestandar', upload.single('archivo'), controller.importSubestandar);

module.exports = router;

const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/programmerController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', controller.list);
router.get('/:id', controller.detail);

router.post(
  '/',
  authorizeRoles('Administrador'),
  [body('nombre').notEmpty(), body('paisBase').notEmpty(), body('activo').isBoolean().optional()],
  controller.create
);

router.put(
  '/:id',
  authorizeRoles('Administrador'),
  [body('activo').optional()],
  controller.update
);

router.delete('/:id', authorizeRoles('Administrador'), controller.remove);

module.exports = router;

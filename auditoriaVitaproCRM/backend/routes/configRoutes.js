const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/configController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', controller.list);

router.post(
  '/',
  authorizeRoles('Administrador'),
  [body('tipo').notEmpty(), body('nombre').notEmpty()],
  controller.create
);

router.put(
  '/:id',
  authorizeRoles('Administrador'),
  [body('nombre').optional()],
  controller.update
);

router.delete('/:id', authorizeRoles('Administrador'), controller.remove);

module.exports = router;

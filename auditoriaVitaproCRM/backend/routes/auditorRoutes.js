const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/auditorController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', controller.list);
router.get('/:id', controller.detail);

router.post(
  '/',
  authorizeRoles('Administrador'),
  [
    body('anio').isInt().optional(),
    body('nombre').notEmpty(),
    body('areaBase').notEmpty(),
    body('programadorId').isInt().optional(),
    body('pais').notEmpty()
  ],
  controller.create
);

router.put(
  '/:id',
  authorizeRoles('Administrador'),
  [
    body('anio').optional(),
    body('nombre').optional(),
    body('areaBase').optional(),
    body('programadorId').optional(),
    body('pais').optional()
  ],
  controller.update
);

router.delete('/:id', authorizeRoles('Administrador'), controller.remove);

module.exports = router;

const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/substandardController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', controller.list);
router.get('/:id', controller.detail);

const validators = [
  body('tipo').notEmpty(),
  body('departamento').notEmpty(),
  body('factor').notEmpty(),
  body('usuario').notEmpty(),
  body('fecha').notEmpty(),
  body('auditorId').notEmpty()
];

router.post(
  '/',
  authorizeRoles('Administrador', 'Programador', 'Auditor'),
  upload.single('archivo'),
  validators,
  controller.create
);

router.put(
  '/:id',
  authorizeRoles('Administrador', 'Programador', 'Auditor'),
  upload.single('archivo'),
  controller.update
);

router.delete('/:id', authorizeRoles('Administrador'), controller.remove);

module.exports = router;

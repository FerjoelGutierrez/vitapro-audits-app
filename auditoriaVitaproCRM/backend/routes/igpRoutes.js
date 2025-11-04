const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/igpController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', controller.list);
router.get('/:id', controller.detail);

const igpValidators = [
  body('prioridad').notEmpty(),
  body('fechaHallazgo').notEmpty(),
  body('estado').isIn(['Hecho', 'En Proceso', 'Pendiente']),
  body('descripcionProblema').notEmpty(),
  body('auditorId').notEmpty()
];

router.post(
  '/',
  authorizeRoles('Administrador', 'Programador', 'Auditor'),
  upload.single('archivo'),
  igpValidators,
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

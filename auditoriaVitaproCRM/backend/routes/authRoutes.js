const express = require('express');
const { body } = require('express-validator');
const {
  login,
  register,
  getProfile,
  getUsers,
  patchUser,
  removeUser,
  resetPassword
} = require('../controllers/authController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
  '/login',
  [body('correo').isEmail(), body('contrasena').isLength({ min: 6 })],
  login
);

router.post(
  '/register',
  authenticate,
  authorizeRoles('Administrador'),
  [
    body('nombreCompleto').notEmpty(),
    body('correo').isEmail(),
    body('contrasena').isLength({ min: 6 }),
    body('rol').isIn(['Administrador', 'Programador', 'Auditor'])
  ],
  register
);

router.get('/me', authenticate, getProfile);

router.get('/', authenticate, authorizeRoles('Administrador'), getUsers);
router.patch('/:id', authenticate, authorizeRoles('Administrador'), patchUser);
router.delete('/:id', authenticate, authorizeRoles('Administrador'), removeUser);
router.post('/:id/reset-password', authenticate, authorizeRoles('Administrador'), resetPassword);

module.exports = router;

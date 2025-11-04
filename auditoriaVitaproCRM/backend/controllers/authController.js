const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const {
  getUserByEmail,
  createUser,
  listUsers,
  updateUser,
  deleteUser,
  updateUserPassword
} = require('../models/userModel');

function generateToken(user) {
  return jwt.sign({ userId: user.id, rol: user.rol }, process.env.JWT_SECRET, {
    expiresIn: '12h'
  });
}

async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { correo, contrasena } = req.body;
    const user = await getUserByEmail(correo);

    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const isMatch = await bcrypt.compare(contrasena, user.contrasena);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const token = generateToken(user);
    const { contrasena: _omit, ...userData } = user;

    res.json({ token, user: userData });
  } catch (error) {
    next(error);
  }
}

async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nombreCompleto, correo, contrasena, rol, pais } = req.body;
    const existing = await getUserByEmail(correo);

    if (existing) {
      return res.status(409).json({ message: 'El correo ya está registrado' });
    }

    const contrasenaHash = await bcrypt.hash(contrasena, 10);
    const newUser = await createUser({ nombreCompleto, correo, rol, pais, contrasenaHash });
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
}

async function getProfile(req, res, next) {
  try {
    res.json(req.user);
  } catch (error) {
    next(error);
  }
}

async function getUsers(req, res, next) {
  try {
    const users = await listUsers(req.query);
    res.json(users);
  } catch (error) {
    next(error);
  }
}

async function patchUser(req, res, next) {
  try {
    const updated = await updateUser(req.params.id, req.body);
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

async function removeUser(req, res, next) {
  try {
    await deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function resetPassword(req, res, next) {
  try {
    const { contrasena } = req.body;
    const contrasenaHash = await bcrypt.hash(contrasena, 10);
    await updateUserPassword(req.params.id, contrasenaHash);
    res.json({ message: 'Contraseña actualizada' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  login,
  register,
  getProfile,
  getUsers,
  patchUser,
  removeUser,
  resetPassword
};

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

function tieneTexto(valor) {
    return typeof valor === 'string' && valor.trim().length > 0
}

function datosPublicos({ _id, nombre, email }) {
    return { _id, nombre, email }
}

async function registrar(req, res) {
    const { nombre, email, password } = req.body || {}
    if (![nombre, email, password].every(tieneTexto)) {
        return res.status(400).json({ mensaje: 'Nombre, email y contraseña son obligatorios' })
    }
    if (Buffer.byteLength(password) > 72) {
        return res.status(400).json({ mensaje: 'La contraseña supera el máximo de 72 bytes' })
    }

    try {
        const hash = await bcrypt.hash(password, 10)
        const usuario = await Usuario.create({ nombre, email, password: hash })
        res.status(201).json({ mensaje: 'Usuario registrado', usuario: datosPublicos(usuario) })
    } catch (error) {
        // El índice único también controla registros simultáneos.
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'El correo ya está registrado' })
        }
        res.status(500).json({ mensaje: 'No se pudo registrar el usuario' })
    }
}

async function iniciarSesion(req, res) {
    const { email, password } = req.body || {}
    if (![email, password].every(tieneTexto) || Buffer.byteLength(password) > 72) {
        return res.status(400).json({ mensaje: 'Email y contraseña válidos son obligatorios' })
    }

    try {
        const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() }).select('+password')
        if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' })
        }

        const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
            algorithm: 'HS256',
            expiresIn: '1h'
        })
        res.json({ mensaje: 'Login exitoso', token, usuario: datosPublicos(usuario) })
    } catch {
        res.status(500).json({ mensaje: 'No se pudo iniciar sesión' })
    }
}

module.exports = { registrar, iniciarSesion }

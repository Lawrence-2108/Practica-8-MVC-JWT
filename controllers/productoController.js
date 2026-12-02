const { isObjectIdOrHexString } = require('mongoose')
const Producto = require('../models/Producto')

function camposProducto(body = {}) {
    const campos = ['nombre', 'precio', 'descripcion', 'stock']
    return Object.fromEntries(campos.filter(campo => Object.hasOwn(body, campo))
        .map(campo => [campo, body[campo]]))
}

function errorProducto(res, error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({ mensaje: 'Los datos del producto no son válidos' })
    }
    return res.status(500).json({ mensaje: 'No se pudo completar la operación' })
}

function validarId(req, res, next) {
    if (!isObjectIdOrHexString(req.params.id)) {
        return res.status(400).json({ mensaje: 'Id no válido' })
    }
    next()
}

async function listarProductos(req, res) {
    try {
        res.json(await Producto.find())
    } catch (error) {
        errorProducto(res, error)
    }
}

async function obtenerProducto(req, res) {
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' })
        res.json(producto)
    } catch (error) {
        errorProducto(res, error)
    }
}

async function crearProducto(req, res) {
    try {
        const producto = await Producto.create(camposProducto(req.body))
        res.status(201).json(producto)
    } catch (error) {
        errorProducto(res, error)
    }
}

async function actualizarProducto(req, res) {
    try {
        const campos = camposProducto(req.body)
        if (!Object.keys(campos).length) {
            return res.status(400).json({ mensaje: 'Indica al menos un campo del producto' })
        }
        const producto = await Producto.findByIdAndUpdate(req.params.id, { $set: campos }, {
            new: true,
            runValidators: true
        })
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' })
        res.json(producto)
    } catch (error) {
        errorProducto(res, error)
    }
}

async function eliminarProducto(req, res) {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' })
        res.json({ mensaje: 'Producto eliminado' })
    } catch (error) {
        errorProducto(res, error)
    }
}

module.exports = { validarId, listarProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto }

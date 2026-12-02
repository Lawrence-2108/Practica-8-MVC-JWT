const mongoose = require('mongoose')

const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    precio: { type: Number, required: true, min: 0 },
    descripcion: { type: String, trim: true },
    stock: { type: Number, min: 0, default: 0, validate: Number.isInteger }
})

module.exports = mongoose.model('Producto', productoSchema)

require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const Usuario = require('./models/Usuario')

const app = express()
app.use(express.json())
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error)
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ mensaje: 'El cuerpo debe ser JSON válido' })
    }
    res.status(error.status === 413 ? 413 : 500).json({ mensaje: 'No se pudo procesar la petición' })
})

async function iniciar() {
    try {
        if (!process.env.MONGODB_URI || Buffer.byteLength(process.env.JWT_SECRET || '') < 32) {
            throw new Error('Configura MONGODB_URI y una JWT_SECRET de al menos 32 bytes en .env')
        }
        await mongoose.connect(process.env.MONGODB_URI)
        // El índice único debe estar listo antes de aceptar registros.
        await Usuario.init()
        const puerto = process.env.PORT || 3000
        app.listen(puerto, () => console.log('API disponible en el puerto ' + puerto))
    } catch (error) {
        console.error('No se pudo iniciar la API:', error.message)
        await mongoose.disconnect()
        process.exitCode = 1
    }
}

iniciar()

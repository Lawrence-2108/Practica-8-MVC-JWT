const router = require('express').Router()
const verificarToken = require('../middlewares/auth')
const productos = require('../controllers/productoController')

router.get('/', productos.listarProductos)
router.get('/:id', productos.validarId, productos.obtenerProducto)
router.post('/', verificarToken, productos.crearProducto)
router.put('/:id', verificarToken, productos.validarId, productos.actualizarProducto)
router.delete('/:id', verificarToken, productos.validarId, productos.eliminarProducto)

module.exports = router

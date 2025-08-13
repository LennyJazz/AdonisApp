import router from "@adonisjs/core/services/router";
import ProductoController from "#controllers/ProductoController";

const productos = new ProductoController()

router.post('/productos',productos.crearProducto)
router.put('/producto/:id',productos.actualizarProducto)
router.get('/producto',productos.listarProductos)
router.get('/producto/:id',productos.listarProductoId)
router.delete('/producto/:id',productos.eliminarProducto)


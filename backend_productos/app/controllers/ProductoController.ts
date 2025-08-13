import ProductoService from '../services/ProductoService.js'

// Instancia del servicio
const productoservice = new ProductoService()

export default class ProductoController {
  async crearProducto({ request, response }) {
    try {
      const { name, precio_u, descripcion } = request.body()
      const nuevo = await productoservice.crear({ name, precio_u, descripcion })
      return response.json({ msj: 'producto creado', datos: nuevo })
    } catch (error) {
      return response.json({ error: error.message })
    }
  }

  async listarProductos({ response }) {
    try {
      const lista = await productoservice.listar()
      return response.json({ msj: lista })
    } catch (error) {
      return response.json({ error: error.message })
    }
  }

  async listarProductoId({ params, response }) {
    try {
      const { id } = params
      const producto = await productoservice.listarId(id)
      return response.json({ mensaje: producto })
    } catch (error) {
      return response.json({ error: error.message })
    }
  }

  async actualizarProducto({ params, request, response }) {
    try {
      const { id } = params
      const { name, precio_u, descripcion } = request.body()
      const actualizado = await productoservice.actualizar(id, { name, precio_u, descripcion })
      return response.json({ msj: actualizado })
    } catch (error) {
      return response.json({ error: error.message })
    }
  }

  async eliminarProducto({ params, response }) {
    try {
      const { id } = params
      const resp = await productoservice.eliminar(id)
      return response.json({ msj: resp })
    } catch (error) {
      return response.json({ error: error.message })
    }
  }
}
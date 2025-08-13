import Producto from '../models/producto.js'

export default class ProductoService {
  async crear(datos) {
    return await Producto.create(datos)
  }

  async listar() {
    return await Producto.query()
  }

  async listarId(id) {
    return await Producto.find(id)
  }

  async actualizar(id, datos) {
    const producto = await Producto.find(id)
    producto.name = datos.name
    producto.precio_u = datos.precio_u
    producto.descripcion = datos.descripcion
    await producto.save()
    return producto
  }

  async eliminar(id) {
    const producto = await Producto.find(id)
    if (producto) {
      await producto.delete()
      return 'Eliminado'
    } else {
      return 'No Eliminado'
    }
  }
}
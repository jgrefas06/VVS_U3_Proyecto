function redondear(valor) { return Math.round((valor + Number.EPSILON) * 100) / 100; }

function validarCantidad(cantidad) {
  if (!Number.isSafeInteger(cantidad) || cantidad <= 0) throw new Error('Cantidad inválida');
}

export class Carrito {
  #productos = new Map();
  agregar({ id, nombre, precio, cantidad }) {
    if (typeof id !== 'string' || !id.trim()) throw new Error('ID inválido');
    if (typeof nombre !== 'string' || !nombre.trim()) throw new Error('Nombre inválido');
    if (!Number.isFinite(precio) || precio < 0) throw new Error('Precio inválido');
    validarCantidad(cantidad);
    if (this.#productos.has(id)) throw new Error('ID duplicado');
    this.#productos.set(id, { id, nombre, precio, cantidad });
  }
  listar() { return [...this.#productos.values()].map(p => ({ ...p })); }
  subtotal() { return redondear(this.listar().reduce((s, p) => s + p.precio * p.cantidad, 0)); }
  total(descuento = 0) {
    if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) throw new Error('Descuento inválido');
    return redondear(this.subtotal() * (1 - descuento / 100));
  }
  actualizarCantidad(id, cantidad) {
    validarCantidad(cantidad);
    this.#buscar(id).cantidad = cantidad;
  }
  eliminar(id) {
    this.#buscar(id);
    this.#productos.delete(id);
  }
  #buscar(id) {
    const producto = this.#productos.get(id);
    if (!producto) throw new Error('Producto inexistente');
    return producto;
  }
}

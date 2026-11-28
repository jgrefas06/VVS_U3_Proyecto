export class Carrito {
  #productos = new Map();
  agregar({ id, nombre, precio, cantidad }) {
    if (typeof id !== 'string' || !id.trim()) throw new Error('ID inválido');
    if (typeof nombre !== 'string' || !nombre.trim()) throw new Error('Nombre inválido');
    if (!Number.isFinite(precio) || precio < 0) throw new Error('Precio inválido');
    if (!Number.isSafeInteger(cantidad) || cantidad <= 0) throw new Error('Cantidad inválida');
    if (this.#productos.has(id)) throw new Error('ID duplicado');
    this.#productos.set(id, { id, nombre, precio, cantidad });
  }
  listar() { return [...this.#productos.values()].map(p => ({ ...p })); }
}

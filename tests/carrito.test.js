import { describe, it, expect, beforeEach } from 'vitest';
import { Carrito } from '../src/carrito.js';
const producto = { id: 'A', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 };
let c;
beforeEach(() => { c = new Carrito(); });
describe('RF-01 / RF-05: agregar', () => {
  it('TC-01 agrega un producto', () => { c.agregar(producto); expect(c.listar()).toEqual([producto]); });
  it('TC-02 admite precio cero', () => { c.agregar({...producto, precio:0}); expect(c.listar()[0].precio).toBe(0); });
  it.each([-1, NaN, Infinity, '2'])('TC-03 rechaza precio %s', precio => { expect(() => c.agregar({...producto, precio})).toThrow('Precio inválido'); });
  it.each([0,-1,1.5,NaN,'2',Infinity])('TC-04 rechaza cantidad %s', cantidad => { expect(() => c.agregar({...producto,cantidad})).toThrow('Cantidad inválida'); });
  it('TC-05 rechaza ID repetido', () => { c.agregar(producto); expect(() => c.agregar(producto)).toThrow('ID duplicado'); });
  it.each(['', ' ', 1])('TC-06 ID inválido %s', id => expect(() => c.agregar({...producto,id})).toThrow('ID inválido'));
  it.each(['', ' ', null])('TC-07 nombre inválido %s', nombre => expect(() => c.agregar({...producto,nombre})).toThrow('Nombre inválido'));
  it('TC-08 protege los datos internos', () => { c.agregar(producto); c.listar()[0].cantidad=9; expect(c.listar()[0].cantidad).toBe(2); });
});
describe('RF-02 / RF-03: importes', () => {
  it('TC-09 carrito vacío', () => { expect(c.subtotal()).toBe(0); expect(c.total()).toBe(0); });
  it('TC-10 suma productos', () => { c.agregar(producto); c.agregar({...producto,id:'B',precio:1.25}); expect(c.subtotal()).toBe(7.5); });
  it.each([[0,5],[20,4],[100,0],[99.99,0]])('TC-11 descuento %s', (d, esperado) => { c.agregar(producto); expect(c.total(d)).toBe(esperado); });
  it.each([-1,101,NaN,Infinity,'10'])('TC-12 descuento inválido %s', d => expect(() => c.total(d)).toThrow('Descuento inválido'));
  it('TC-13 redondea centavos', () => { c.agregar({...producto,precio:0.1,cantidad:3}); expect(c.subtotal()).toBe(0.3); });
});
describe('RF-04 / RF-05: modificar', () => {
  it('TC-14 actualiza cantidad', () => { c.agregar(producto); c.actualizarCantidad('A',3); expect(c.subtotal()).toBe(7.5); });
  it('TC-15 elimina producto', () => { c.agregar(producto); c.eliminar('A'); expect(c.listar()).toEqual([]); expect(c.total()).toBe(0); });
  it.each([0,-2,1.2,'3'])('TC-16 actualización inválida %s', n => { c.agregar(producto); expect(() => c.actualizarCantidad('A',n)).toThrow('Cantidad inválida'); expect(c.subtotal()).toBe(5); });
  it('TC-17 ID inexistente', () => { expect(() => c.actualizarCantidad('X',1)).toThrow('Producto inexistente'); expect(() => c.eliminar('X')).toThrow('Producto inexistente'); });
});

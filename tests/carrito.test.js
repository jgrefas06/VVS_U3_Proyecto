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

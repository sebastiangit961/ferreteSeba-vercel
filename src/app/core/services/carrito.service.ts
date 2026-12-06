import { computed, effect, Injectable, signal } from '@angular/core';
import { Producto } from '../models/producto.model';
import { ItemCarrito } from '../models/item-carrito.model';

const STORAGE_KEY = 'carrito';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private _items = signal<ItemCarrito[]>(this.cargar());
  items = this._items.asReadonly();

  cantidadTotal = computed(() => this._items().reduce((acc, i) => acc + i.cantidad, 0));
  total = computed(() => this._items().reduce((acc, i) => acc + Number(i.producto.precio) * i.cantidad, 0));

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
      } catch { }
    });
  }

  agregar(producto: Producto, cantidad = 1): boolean {
    const stock = producto.stock ?? 0;
    const existente = this._items().find((i) => i.producto.id === producto.id);
    let nueva = (existente?.cantidad ?? 0) + cantidad;
    const completo = nueva <= stock;
    nueva = Math.min(nueva, stock);
    if (nueva <= 0) return false;

    this._items.update((items) =>
      existente
        ? items.map((i) => (i.producto.id === producto.id ? { producto, cantidad: nueva } : i))
        : [...items, { producto, cantidad: nueva }]
    );
    return completo;
  }

  cambiarCantidad(id: number, cantidad: number) {
    if (cantidad <= 0) return this.quitar(id);
    this._items.update((items) =>
      items.map((i) =>
        i.producto.id === id ? { ...i, cantidad: Math.min(cantidad, i.producto.stock ?? cantidad) } : i
      )
    );
  }

  quitar(id: number) {
    this._items.update((items) => items.filter((i) => i.producto.id !== id));
  }

  vaciar() {
    this._items.set([]);
  }

  private cargar(): ItemCarrito[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}
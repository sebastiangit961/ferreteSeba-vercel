import { Producto } from './producto.model';

export type EstadoPedido = 'Pendiente' | 'Procesando' | 'Enviado' | 'Entregado' | 'Cancelado';
export type MetodoPago = 'Tarjeta' | 'Transferencia' | 'Efectivo';

export interface DetallePedido {
  id: number;
  pedido_id: number;
  producto_id: number;
  cantidad: number;
  precio_unitario_al_comprar: number;
  producto?: Producto;
}

export interface Pedido {
  id: number;
  user_id: number;
  fecha_pedido: string;
  estado: EstadoPedido;
  total_pedido: number;
  direccion_envio: string;
  metodo_pago: MetodoPago;
  estado_pago: 'Pagado' | 'Pendiente de pago';
  detalles?: DetallePedido[];
  user?: { id: number; name: string; email: string };
}

export interface NuevoPedido {
  direccion_envio: string;
  metodo_pago: MetodoPago;
  numero_tarjeta: string | null;
  items: { producto_id: number; cantidad: number }[];
}
export function Estado(estado: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
  switch (estado) {
    case 'Entregado': return 'success';
    case 'Enviado': return 'info';
    case 'Procesando': return 'warn';
    case 'Cancelado': return 'danger';
    default: return 'secondary';
  }
}
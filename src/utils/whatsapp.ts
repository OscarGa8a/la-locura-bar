export const WHATSAPP_PHONE = '573180429823';

export function formatCOP(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface EstimateItem {
  name: string;
  presentation?: string;
  quantity: number;
  subtotal: number;
}

export function buildWhatsAppEstimateUrl(items: EstimateItem[], total: number): string {
  const lines = items
    .filter((item) => item.quantity > 0)
    .map(
      (item) =>
        `${item.quantity} × ${item.name}${item.presentation ? ` (${item.presentation})` : ''} — ${formatCOP(item.subtotal)}`
    )
    .join('\n');

  const message = [
    'Hola, quiero compartir este estimado de La Locura Bar:',
    '',
    lines,
    '',
    `Total estimado: ${formatCOP(total)}`,
    '',
    'Este cálculo es orientativo y no es un pedido. Los valores pueden cambiar según la carta vigente.',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export interface ReserveData {
  name: string;
  people: string | number;
  date: string;
  time: string;
}

// Mismo mensaje que producción, con «persona» en singular cuando es 1.
// `people` llega como en el selector: «1 persona», «2 personas», … «10+ personas».
export function buildWhatsAppReserveUrl(data: ReserveData): string {
  const people = typeof data.people === 'number' ? pluralPeople(data.people) : data.people;
  const message = `¡Hola! Quisiera confirmar mi reserva para ${people} el ${data.date} a las ${data.time}. Mi nombre es ${data.name.trim()}.`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function pluralPeople(n: number): string {
  return `${n} ${n === 1 ? 'persona' : 'personas'}`;
}

export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const message = customMessage || 'Hola, quiero consultar información sobre La Locura Bar.';
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

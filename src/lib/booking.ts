import { CAFE_INFO } from '../data/cafeInfo';
import { formatIndonesianDate } from './time';

export type ReservationArea = 'INDOOR' | 'OUTDOOR';

export interface ReservationSummary {
  bookingCode: string;
  customerName: string;
  whatsapp: string;
  whatsappDisplay: string;
  reservationDate: string;
  arrivalTime: string;
  lateDeadlineWib: string;
  guests: number;
  area: ReservationArea;
  notes: string;
  agreedLatePolicy: boolean;
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateBookingCode(): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += CODE_CHARS[bytes[i] % CODE_CHARS.length];
  }
  return `LH-${code}`;
}

export function normalizeWhatsapp(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  if (!digits) return null;

  let normalized = digits;
  if (normalized.startsWith('0')) {
    normalized = `62${normalized.slice(1)}`;
  } else if (normalized.startsWith('8')) {
    normalized = `62${normalized}`;
  }

  if (!/^628\d{7,12}$/.test(normalized)) {
    return null;
  }
  return normalized;
}

export function buildWhatsappConfirmUrl(summary: ReservationSummary): string {
  const areaLabel = summary.area === 'INDOOR' ? 'Indoor (Ber-AC)' : 'Outdoor (Teras / Taman)';
  const lines = [
    `Halo *${CAFE_INFO.name}*, saya ingin mengonfirmasi reservasi meja:`,
    '',
    `Kode Booking: *${summary.bookingCode}*`,
    `Nama: ${summary.customerName}`,
    `No. WhatsApp: ${summary.whatsappDisplay}`,
    `Tanggal: ${formatIndonesianDate(summary.reservationDate)}`,
    `Jam Kedatangan: ${summary.arrivalTime} WIB`,
    `Batas Maksimal Hadir (+10 menit): *${summary.lateDeadlineWib} WIB*`,
    `Jumlah Tamu: ${summary.guests} orang`,
    `Area: ${areaLabel}`,
  ];

  if (summary.notes.trim()) {
    lines.push(`Catatan: ${summary.notes.trim()}`);
  }

  lines.push('');
  lines.push('Saya memahami bahwa keterlambatan lebih dari 10 menit akan membatalkan reservasi meja secara otomatis.');

  const text = encodeURIComponent(lines.join('\n'));
  const targetPhone = CAFE_INFO.whatsappNumber.replace(/\D/g, '');
  return targetPhone ? `https://wa.me/${targetPhone}?text=${text}` : `https://wa.me/?text=${text}`;
}

import { CAFE_INFO } from '../data/cafeInfo';

export interface WibNow {
  dateStr: string;
  hour: number;
  minute: number;
  timeStr: string;
  totalMinutes: number;
}

export interface CafeOpenStatus {
  isOpen: boolean;
  label: string;
  sublabel: string;
  currentTimeWib: string;
}

const WIB_TIMEZONE = 'Asia/Jakarta';

export function getWibNow(now: Date = new Date()): WibNow {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: WIB_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const rawHour = Number(map.hour);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(map.minute);
  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');

  return {
    dateStr: `${map.year}-${map.month}-${map.day}`,
    hour,
    minute,
    timeStr: `${hh}:${mm}`,
    totalMinutes: hour * 60 + minute,
  };
}

export function getCafeOpenStatus(now: Date = new Date()): CafeOpenStatus {
  const wib = getWibNow(now);
  const openMinutes = CAFE_INFO.openHour * 60;
  const closeMinutes = CAFE_INFO.closeHour * 60;
  const isOpen = wib.totalMinutes >= openMinutes && wib.totalMinutes < closeMinutes;

  return {
    isOpen,
    label: isOpen ? 'Sedang Buka' : 'Sedang Tutup',
    sublabel: isOpen
      ? `Buka hingga 22.00 WIB · Sekarang ${wib.timeStr} WIB`
      : `Buka kembali pukul 07.00 WIB · Sekarang ${wib.timeStr} WIB`,
    currentTimeWib: wib.timeStr,
  };
}

export function addMinutesToTime(timeStr: string, minutesToAdd: number): string {
  const match = /^(\d{2}):(\d{2})$/.exec(timeStr);
  if (!match) return timeStr;
  const total = Number(match[1]) * 60 + Number(match[2]) + minutesToAdd;
  const wrapped = ((total % (24 * 60)) + 24 * 60) % (24 * 60);
  const hh = String(Math.floor(wrapped / 60)).padStart(2, '0');
  const mm = String(wrapped % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function isValidReservationTime(timeStr: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(timeStr)) return false;
  return timeStr >= CAFE_INFO.reservationMinTime && timeStr <= CAFE_INFO.reservationMaxTime;
}

function addDaysToDateStr(dateStr: string, days: number): string {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!parts) return dateStr;
  const utcDate = new Date(Date.UTC(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3])));
  utcDate.setUTCDate(utcDate.getUTCDate() + days);
  const year = utcDate.getUTCFullYear();
  const month = String(utcDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(utcDate.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDefaultReservationDateTime(now: Date = new Date()): {
  dateStr: string;
  timeStr: string;
} {
  const wib = getWibNow(now);
  // Round up to the next 15-minute slot + 15m buffer
  const nextSlot = Math.ceil((wib.totalMinutes + 15) / 15) * 15;
  const minMinutes = 7 * 60;
  const maxMinutes = 21 * 60 + 30;

  if (nextSlot > maxMinutes) {
    return {
      dateStr: addDaysToDateStr(wib.dateStr, 1),
      timeStr: '09:00',
    };
  }

  if (nextSlot < minMinutes) {
    return {
      dateStr: wib.dateStr,
      timeStr: '09:00',
    };
  }

  const hh = String(Math.floor(nextSlot / 60)).padStart(2, '0');
  const mm = String(nextSlot % 60).padStart(2, '0');
  return {
    dateStr: wib.dateStr,
    timeStr: `${hh}:${mm}`,
  };
}

export function getDefaultReservationTime(now: Date = new Date()): string {
  return getDefaultReservationDateTime(now).timeStr;
}

export function formatIndonesianDate(dateStr: string): string {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!parts) return dateStr;
  const utcDate = new Date(Date.UTC(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3])));
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
}

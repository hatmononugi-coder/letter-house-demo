import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock,
  Minus,
  Plus,
  Sparkles,
  Trees,
  Users,
  Wind,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';
import {
  generateBookingCode,
  normalizeWhatsapp,
  type ReservationArea,
  type ReservationSummary,
} from '../lib/booking';
import {
  addMinutesToTime,
  getDefaultReservationDateTime,
  getWibNow,
  isValidReservationTime,
} from '../lib/time';

interface ReservationFormProps {
  onSuccess: (summary: ReservationSummary) => void;
}

interface FormErrors {
  customerName?: string;
  whatsapp?: string;
  reservationDate?: string;
  arrivalTime?: string;
  guests?: string;
  area?: string;
  agreedLatePolicy?: string;
}

export function ReservationForm({ onSuccess }: ReservationFormProps) {
  const initialWib = getWibNow();
  const [defaultSlot] = useState(() => getDefaultReservationDateTime());
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [reservationDate, setReservationDate] = useState(defaultSlot.dateStr);
  const [arrivalTime, setArrivalTime] = useState(defaultSlot.timeStr);
  const [guests, setGuests] = useState(2);
  const [area, setArea] = useState<ReservationArea>('INDOOR');
  const [notes, setNotes] = useState('');
  const [agreedLatePolicy, setAgreedLatePolicy] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validTime = isValidReservationTime(arrivalTime);
  const lateDeadlinePreview = validTime
    ? addMinutesToTime(arrivalTime, CAFE_INFO.lateToleranceMinutes)
    : '--:--';

  function handleGuestsChange(next: number) {
    const clamped = Math.max(1, Math.min(20, next));
    setGuests(clamped);
    if (errors.guests) {
      setErrors((prev) => ({ ...prev, guests: undefined }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const wibNow = getWibNow();
    const nextErrors: FormErrors = {};

    const trimmedName = customerName.trim();
    if (trimmedName.length < 2) {
      nextErrors.customerName = 'Nama lengkap minimal 2 huruf.';
    }

    const normalizedWa = normalizeWhatsapp(whatsapp);
    if (!normalizedWa) {
      nextErrors.whatsapp = 'Masukkan nomor WhatsApp aktif yang valid (contoh: 081234567890).';
    }

    if (!reservationDate || reservationDate < wibNow.dateStr) {
      nextErrors.reservationDate = 'Tanggal reservasi tidak boleh di masa lalu (mengacu waktu WIB).';
    }

    if (!isValidReservationTime(arrivalTime)) {
      nextErrors.arrivalTime = 'Jam kedatangan hanya tersedia antara 07.00 – 21.30 WIB.';
    } else if (reservationDate === wibNow.dateStr && arrivalTime < wibNow.timeStr) {
      nextErrors.arrivalTime = `Untuk hari ini, pilih jam setelah waktu sekarang (${wibNow.timeStr} WIB).`;
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      nextErrors.guests = 'Jumlah tamu harus antara 1 sampai 20 orang.';
    }

    if (area !== 'INDOOR' && area !== 'OUTDOOR') {
      nextErrors.area = 'Pilih salah satu area (Indoor atau Outdoor).';
    }

    if (!agreedLatePolicy) {
      nextErrors.agreedLatePolicy =
        'Anda wajib menyetujui aturan batas keterlambatan maksimal 10 menit.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !normalizedWa) {
      return;
    }

    const summary: ReservationSummary = {
      bookingCode: generateBookingCode(),
      customerName: trimmedName,
      whatsapp: normalizedWa,
      whatsappDisplay: whatsapp.trim(),
      reservationDate,
      arrivalTime,
      lateDeadlineWib: addMinutesToTime(arrivalTime, CAFE_INFO.lateToleranceMinutes),
      guests,
      area,
      notes: notes.trim(),
      agreedLatePolicy: true,
    };

    onSuccess(summary);
  }

  return (
    <section
      id="reservasi"
      className="scroll-mt-16 border-t border-[#E5D9CA] bg-[#FDFBF8] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#E5D9CA] bg-[#F3EBE0] px-3 py-1 text-xs font-semibold text-[#8F542C]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Konfirmasi via WhatsApp · Khusus Booking Meja</span>
          </div>
          <h2 className="font-logo text-lg font-semibold tracking-[0.2em] text-[#221610] uppercase sm:text-2xl">
            Reservasi Meja
          </h2>
          <p className="mt-2 text-sm text-[#6E5D52]">
            Pesan meja terlebih dahulu tanpa pre-order menu. Buka setiap hari pukul{' '}
            <strong className="font-semibold text-[#221610]">07.00 – 22.00 WIB</strong>.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-5 rounded-3xl border border-[#E5D9CA] bg-[#F3EBE0] p-5 shadow-sm sm:p-8"
        >
          {/* Name & WhatsApp */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="customerName"
                className="mb-1.5 block text-xs font-semibold text-[#221610] sm:text-sm"
              >
                Nama Pemesan <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errors.customerName) setErrors((p) => ({ ...p, customerName: undefined }));
                }}
                placeholder="Contoh: Budi Santoso"
                className="w-full rounded-xl border border-[#E5D9CA] bg-[#FDFBF8] px-3.5 py-2.5 text-sm text-[#221610] placeholder:text-[#6E5D52]/65 focus:border-[#A86B3E] focus:ring-2 focus:ring-[#A86B3E]/15 focus:outline-none"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="whatsapp"
                className="mb-1.5 block text-xs font-semibold text-[#221610] sm:text-sm"
              >
                No. WhatsApp Aktif <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="whatsapp"
                type="tel"
                inputMode="tel"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(e.target.value);
                  if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: undefined }));
                }}
                placeholder="081234567890"
                className="w-full rounded-xl border border-[#E5D9CA] bg-[#FDFBF8] px-3.5 py-2.5 text-sm text-[#221610] placeholder:text-[#6E5D52]/65 focus:border-[#A86B3E] focus:ring-2 focus:ring-[#A86B3E]/15 focus:outline-none"
              />
              {errors.whatsapp && (
                <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.whatsapp}</p>
              )}
            </div>
          </div>

          {/* Date, Arrival Time, Guests */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="reservationDate"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#221610] sm:text-sm"
              >
                <Calendar className="h-3.5 w-3.5 text-[#8F542C]" />
                <span>Tanggal</span> <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="reservationDate"
                type="date"
                min={initialWib.dateStr}
                value={reservationDate}
                onChange={(e) => {
                  setReservationDate(e.target.value);
                  if (errors.reservationDate) {
                    setErrors((p) => ({ ...p, reservationDate: undefined }));
                  }
                }}
                className="w-full rounded-xl border border-[#E5D9CA] bg-[#FDFBF8] px-3.5 py-2.5 text-sm text-[#221610] focus:border-[#A86B3E] focus:ring-2 focus:ring-[#A86B3E]/15 focus:outline-none"
              />
              {errors.reservationDate && (
                <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.reservationDate}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="arrivalTime"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#221610] sm:text-sm"
              >
                <Clock className="h-3.5 w-3.5 text-[#8F542C]" />
                <span>Jam Kedatangan (WIB)</span> <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="arrivalTime"
                type="time"
                min={CAFE_INFO.reservationMinTime}
                max={CAFE_INFO.reservationMaxTime}
                value={arrivalTime}
                onChange={(e) => {
                  setArrivalTime(e.target.value);
                  if (errors.arrivalTime) setErrors((p) => ({ ...p, arrivalTime: undefined }));
                }}
                className="w-full rounded-xl border border-[#E5D9CA] bg-[#FDFBF8] px-3.5 py-2.5 text-sm text-[#221610] focus:border-[#A86B3E] focus:ring-2 focus:ring-[#A86B3E]/15 focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-[#6E5D52]">Rentang 07.00 – 21.30 WIB</p>
              {errors.arrivalTime && (
                <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.arrivalTime}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="guests"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#221610] sm:text-sm"
              >
                <Users className="h-3.5 w-3.5 text-[#8F542C]" />
                <span>Jumlah Orang</span> <span className="text-[#B91C1C]">*</span>
              </label>
              <div className="flex items-center rounded-xl border border-[#E5D9CA] bg-[#FDFBF8]">
                <button
                  type="button"
                  onClick={() => handleGuestsChange(guests - 1)}
                  aria-label="Kurangi jumlah orang"
                  className="cursor-pointer px-3 py-2.5 text-[#221610] hover:bg-[#EDE3D6] disabled:opacity-40"
                  disabled={guests <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  id="guests"
                  type="number"
                  min={1}
                  max={20}
                  value={guests}
                  onChange={(e) => handleGuestsChange(Number(e.target.value) || 1)}
                  className="w-full bg-transparent text-center text-sm font-semibold tabular-nums text-[#221610] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleGuestsChange(guests + 1)}
                  aria-label="Tambah jumlah orang"
                  className="cursor-pointer px-3 py-2.5 text-[#221610] hover:bg-[#EDE3D6] disabled:opacity-40"
                  disabled={guests >= 20}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-[11px] text-[#6E5D52]">Maksimal 20 orang</p>
              {errors.guests && (
                <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.guests}</p>
              )}
            </div>
          </div>

          {/* Automatic +10 Minute Deadline Preview */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#E5D9CA] bg-[#FDFBF8] px-4 py-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8F542C]" />
            <div className="text-xs leading-relaxed text-[#221610]/85 sm:text-sm">
              <span className="font-medium">Batas Maksimal Hadir (+10 menit): </span>
              <strong className="font-display font-bold text-[#B91C1C]">
                {validTime ? `${lateDeadlinePreview} WIB` : 'Pilih jam 07.00 – 21.30 WIB'}
              </strong>
              <p className="mt-0.5 text-[11px] text-[#6E5D52] sm:text-xs">
                Meja ditahan hingga 10 menit setelah jam kedatangan yang dipilih.
              </p>
            </div>
          </div>

          {/* Area Selection (Indoor / Outdoor) */}
          <div>
            <span className="mb-2 block text-xs font-semibold text-[#221610] sm:text-sm">
              Pilih Area Tempat Duduk <span className="text-[#B91C1C]">*</span>
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setArea('INDOOR')}
                aria-pressed={area === 'INDOOR'}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  area === 'INDOOR'
                    ? 'border-[#221610] bg-[#FDFBF8] ring-2 ring-[#A86B3E]/25'
                    : 'border-[#E5D9CA] bg-[#FDFBF8]/75 hover:border-[#A86B3E]/60'
                }`}
              >
                <div
                  className={`rounded-xl p-2 ${
                    area === 'INDOOR'
                      ? 'bg-[#221610] text-[#FDFBF8]'
                      : 'bg-[#EDE3D6] text-[#8F542C]'
                  }`}
                >
                  <Wind className="h-4 w-4" />
                </div>
                <span className="font-display text-sm font-bold text-[#221610]">
                  Indoor
                </span>
              </button>

              <button
                type="button"
                onClick={() => setArea('OUTDOOR')}
                aria-pressed={area === 'OUTDOOR'}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  area === 'OUTDOOR'
                    ? 'border-[#221610] bg-[#FDFBF8] ring-2 ring-[#A86B3E]/25'
                    : 'border-[#E5D9CA] bg-[#FDFBF8]/75 hover:border-[#A86B3E]/60'
                }`}
              >
                <div
                  className={`rounded-xl p-2 ${
                    area === 'OUTDOOR'
                      ? 'bg-[#221610] text-[#FDFBF8]'
                      : 'bg-[#EDE3D6] text-[#8F542C]'
                  }`}
                >
                  <Trees className="h-4 w-4" />
                </div>
                <span className="font-display text-sm font-bold text-[#221610]">
                  Outdoor
                </span>
              </button>
            </div>
            {errors.area && (
              <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.area}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="notes"
              className="mb-1.5 block text-xs font-semibold text-[#221610] sm:text-sm"
            >
              Catatan Tambahan <span className="font-normal text-[#6E5D52]">(Opsional)</span>
            </label>
            <textarea
              id="notes"
              rows={2}
              maxLength={250}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Mis. butuh stopkontak, kursi bayi, atau area dekat jendela"
              className="w-full rounded-xl border border-[#E5D9CA] bg-[#FDFBF8] px-3.5 py-2.5 text-sm text-[#221610] placeholder:text-[#6E5D52]/65 focus:border-[#A86B3E] focus:ring-2 focus:ring-[#A86B3E]/15 focus:outline-none"
            />
          </div>

          {/* Mandatory Late Policy Checkbox */}
          <div
            className={`rounded-2xl border p-3.5 transition-colors ${
              errors.agreedLatePolicy
                ? 'border-[#B91C1C] bg-[#FEF2F2]'
                : 'border-[#FECACA] bg-[#FEF2F2]/75'
            }`}
          >
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={agreedLatePolicy}
                onChange={(e) => {
                  setAgreedLatePolicy(e.target.checked);
                  if (errors.agreedLatePolicy) {
                    setErrors((p) => ({ ...p, agreedLatePolicy: undefined }));
                  }
                }}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#221610]"
              />
              <span className="text-xs leading-relaxed text-[#221610] sm:text-[13px]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Aturan Keterlambatan:
                </span>{' '}
                Saya setuju apabila terlambat hadir{' '}
                <strong className="font-semibold">lebih dari 10 menit</strong> dari jam kedatangan
                ({validTime ? `lewat pukul ${lateDeadlinePreview} WIB` : 'jam yang dipilih'}), maka
                reservasi meja akan <strong className="font-semibold">batal otomatis</strong>.
              </span>
            </label>
            {errors.agreedLatePolicy && (
              <p className="mt-2 pl-7 text-xs font-semibold text-[#B91C1C]">
                {errors.agreedLatePolicy}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="group flex min-h-[50px] w-full cursor-pointer items-stretch overflow-hidden rounded-xl bg-[#221610] font-display text-sm font-bold text-[#FDFBF8] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99] sm:text-base"
          >
            <span className="flex flex-1 items-center justify-center px-6 py-3.5">
              Buat Ringkasan Reservasi
            </span>
            <span className="flex w-14 shrink-0 items-center justify-center bg-[#A86B3E] text-[#FDFBF8] transition-colors group-hover:bg-[#8F542C]">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, X } from 'lucide-react';
import { buildWhatsappConfirmUrl, type ReservationSummary } from '../lib/booking';
import { formatIndonesianDate } from '../lib/time';

interface ReservationModalProps {
  summary: ReservationSummary | null;
  onClose: () => void;
}

export function ReservationModal({ summary, onClose }: ReservationModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!summary) return;
    setCopied(false);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [summary, onClose]);

  if (!summary) return null;

  const waUrl = buildWhatsappConfirmUrl(summary);

  async function handleCopyCode() {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary.bookingCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1C1917]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[#E7DFD5] bg-white p-5 shadow-xl sm:rounded-3xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-full bg-[#F0FDF4] p-2 text-[#15803D]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-[#4A3222] uppercase">
                Konfirmasi via WhatsApp
              </span>
              <h3
                id="reservation-modal-title"
                className="font-display text-lg font-bold text-[#1C1917] sm:text-xl"
              >
                Ringkasan Reservasi Meja
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan reservasi"
            className="cursor-pointer rounded-xl p-2 text-[#1C1917]/60 hover:bg-[#EFE7DC] hover:text-[#1C1917]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Booking Code Box */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#E7DFD5] bg-[#FAF7F2] px-4 py-3.5">
          <div>
            <span className="block text-[11px] font-medium text-[#1C1917]/60">
              Kode Booking
            </span>
            <span className="font-display text-2xl font-extrabold tracking-wider text-[#4A3222]">
              {summary.bookingCode}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7DFD5] bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#EFE7DC]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#15803D]" />
                <span className="text-[#15803D]">Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Salin Kode</span>
              </>
            )}
          </button>
        </div>

        {/* Details */}
        <dl className="mt-4 divide-y divide-[#EFE7DC] rounded-2xl border border-[#E7DFD5] bg-white px-4 text-sm">
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#1C1917]/65">Nama Pemesan</dt>
            <dd className="text-right font-semibold text-[#1C1917]">{summary.customerName}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#1C1917]/65">No. WhatsApp</dt>
            <dd className="text-right font-medium tabular-nums text-[#1C1917]">
              {summary.whatsappDisplay}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#1C1917]/65">Tanggal</dt>
            <dd className="text-right font-medium text-[#1C1917]">
              {formatIndonesianDate(summary.reservationDate)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#1C1917]/65">Jam Kedatangan</dt>
            <dd className="text-right font-semibold tabular-nums text-[#1C1917]">
              {summary.arrivalTime} WIB
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="font-medium text-[#B91C1C]">Batas Maksimal Hadir (+10 mnt)</dt>
            <dd className="text-right font-bold tabular-nums text-[#B91C1C]">
              {summary.lateDeadlineWib} WIB
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#1C1917]/65">Jumlah Tamu</dt>
            <dd className="text-right font-semibold text-[#1C1917]">{summary.guests} orang</dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#1C1917]/65">Area</dt>
            <dd className="text-right font-semibold text-[#1C1917]">
              {summary.area === 'INDOOR' ? 'Indoor' : 'Outdoor'}
            </dd>
          </div>
          {summary.notes && (
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#1C1917]/65">Catatan</dt>
              <dd className="max-w-[65%] text-right text-[#1C1917]">{summary.notes}</dd>
            </div>
          )}
        </dl>

        <p className="mt-3 text-center text-[11px] text-[#1C1917]/60">
          *Silakan kirim ringkasan ini ke WhatsApp resmi Letter House Cafe untuk konfirmasi meja.
        </p>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row-reverse">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#4A3222] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#362317]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Kirim Konfirmasi via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border border-[#E7DFD5] bg-[#FAF7F2] px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#EFE7DC]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

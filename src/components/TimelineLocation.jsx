import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import {
  EVENT,
  getEventDateDisplay,
  getEventTimeDisplay,
  getGoogleCalendarUrl,
  getGoogleMapsUrl,
  getTelHref,
} from "../config/eventData.js";

export default function TimelineLocation() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const eventDate = getEventDateDisplay(EVENT.startDateTime);
  const startTime = getEventTimeDisplay(EVENT.startDateTime);
  const endTime = getEventTimeDisplay(EVENT.endDateTime);
  const mapsUrl = getGoogleMapsUrl(EVENT.venueName, EVENT.venueAddress);
  const calendarUrl = getGoogleCalendarUrl(EVENT);
  const telHref = getTelHref(EVENT.phone);
  const fullAddress = `${EVENT.venueName}, ${EVENT.venueAddress}`;

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullAddress);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = fullAddress;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("[Copy] Không thể sao chép địa chỉ:", err);
    }
  };

  return (
    <section className="w-full px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            EVENT_INFO // {eventDate}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Lịch trình & Địa điểm
          </h2>
        </div>

        {/* Bento Grid: Hàng 1 (Ngày & Thời gian + Liên hệ), Hàng 2 (Địa điểm kèm ảnh khuôn viên) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Thẻ 1: Ngày & Thời gian */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-md">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Ngày
                  </span>
                </div>
                <p className="mt-2 font-mono text-lg font-bold tracking-tight text-ink">
                  {eventDate}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Thời gian
                  </span>
                </div>
                <p className="mt-2 font-mono text-lg font-bold tracking-tight text-ink">
                  {startTime} - {endTime}
                </p>
              </div>
            </div>

            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-sm font-medium text-accent transition hover:border-blue-300 hover:bg-blue-100/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Thêm vào Google Calendar</span>
            </a>
          </div>

          {/* Thẻ 2: Số điện thoại liên hệ */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-md">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Số điện thoại liên hệ
                </span>
              </div>

              <p className="mt-3 font-mono text-xl font-bold tracking-tight text-ink">
                {EVENT.phone}
              </p>
            </div>

            <a
              href={telHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-white/85 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-slate-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4 text-slate-600" aria-hidden="true" />
              <span>Gọi ngay</span>
            </a>
          </div>

          {/* Thẻ 3: Địa điểm kèm ảnh hội trường / khuôn viên */}
          <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-md md:col-span-2 md:grid-cols-5 md:items-center">
            <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 md:col-span-3">
              <img
                src={EVENT.venueImage}
                alt={EVENT.venueName}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="flex flex-col justify-between md:col-span-2">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Địa điểm
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
                  {EVENT.venueName}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{EVENT.venueAddress}</p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Mở Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-slate-50/70 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700">Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>Sao chép địa chỉ</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

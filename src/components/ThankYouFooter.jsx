import { EVENT, getEventDateDisplay } from "../config/eventData.js";

export default function ThankYouFooter() {
  const eventDate = getEventDateDisplay(EVENT.startDateTime);

  return (
    <footer className="w-full border-t border-slate-200/80 bg-white/60 px-4 pt-12 pb-24 backdrop-blur-md sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          Cảm ơn bạn đã dành thời gian quý báu và tình cảm chân thành cho ngày đặc biệt này. Sự hiện
          diện và những lời chúc của bạn là nguồn động lực lớn lao trên chặng đường sắp tới.
        </p>

        <p className="mt-5 text-sm font-semibold text-ink">
          {EVENT.graduateName} · {eventDate}
        </p>

        <p className="mt-8 font-mono text-xs text-slate-400">
          Designed &amp; Deployed by Truong Chinh • Graduation 2026
        </p>
      </div>
    </footer>
  );
}

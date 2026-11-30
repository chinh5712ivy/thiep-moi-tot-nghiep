import { useEffect, useState } from "react";
import { ArrowDown, Calendar } from "lucide-react";
import {
  EVENT,
  getEventDateDisplay,
  getEventTimeDisplay,
  getTimeRemaining,
} from "../config/eventData.js";

function padZero(num) {
  return String(num).padStart(2, "0");
}

export default function HeroSection() {
  const [countdown, setCountdown] = useState(() => getTimeRemaining(EVENT.startDateTime));

  useEffect(() => {
    const updateTimer = () => setCountdown(getTimeRemaining(EVENT.startDateTime));
    updateTimer();
    const intervalId = setInterval(updateTimer, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const eventDate = getEventDateDisplay(EVENT.startDateTime);
  const eventTime = getEventTimeDisplay(EVENT.startDateTime);

  const timeUnits = [
    { label: "NGÀY", value: countdown.days },
    { label: "GIỜ", value: countdown.hours },
    { label: "PHÚT", value: countdown.minutes },
    { label: "GIÂY", value: countdown.seconds },
  ];

  return (
    <section className="relative flex min-h-screen supports-[height:100dvh]:min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 py-14 sm:px-6 sm:py-20">
      {/* Ảnh nền trường đại học phủ kín toàn màn hình */}
      <img
        src={EVENT.heroImage}
        alt="Tranh minh họa trường đại học"
        className="absolute inset-0 h-full min-h-screen supports-[height:100dvh]:min-h-dvh w-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />

      {/* Lớp phủ cực nhẹ chỉ tập trung quanh vùng chữ trung tâm để giữ ảnh trong trẻo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,248,255,0.6)_0%,rgba(244,248,255,0.2)_48%,transparent_78%)]"
      />

      {/* Chuyển sắc 28% đáy ảnh hòa tan mượt mà từ trong suốt vào đúng nền #F4F8FF */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-b from-transparent via-[#F4F8FF]/75 to-[#F4F8FF]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Tiêu đề chính */}
        <h1 className="animate-fade-up text-4xl font-extrabold tracking-tight text-ink drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] sm:text-6xl md:text-7xl">
          Graduation{" "}
          <span className="bg-gradient-to-r from-slate-900 via-blue-800 to-sky-600 bg-clip-text text-transparent">
            Ceremony
          </span>
        </h1>

        {/* Lời giới thiệu & Tên nhân vật chính */}
        <p className="mt-4 animate-fade-up text-base font-medium leading-relaxed text-slate-700 drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)] [animation-delay:140ms] sm:mt-5 sm:text-lg">
          Trân trọng kính mời bạn đến dự lễ tốt nghiệp của
        </p>

        <h2 className="mt-2 animate-fade-up text-2xl font-bold tracking-tight text-ink drop-shadow-[0_2px_10px_rgba(255,255,255,0.95)] [animation-delay:200ms] sm:mt-2.5 sm:text-4xl">
          {EVENT.graduateName}
        </h2>

        <div className="mt-4 inline-flex animate-fade-up items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md [animation-delay:260ms] sm:text-sm">
          <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>
            {eventDate} • {eventTime} (GMT+7)
          </span>
        </div>

        {/* Live Countdown Timer (4 ô kính mờ) */}
        <div
          aria-label="Đồng hồ đếm ngược đến lễ tốt nghiệp"
          className="mt-7 grid w-full max-w-lg animate-fade-up grid-cols-4 gap-2 [animation-delay:320ms] sm:mt-8 sm:gap-4"
        >
          {timeUnits.map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white/75 px-1.5 py-3 shadow-sm backdrop-blur-md sm:px-4 sm:py-4"
            >
              <span className="font-mono text-2xl font-bold tabular-nums tracking-tight text-ink sm:text-4xl">
                {padZero(value)}
              </span>
              <span className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500 sm:text-xs">
                {label}
              </span>
            </div>
          ))}
        </div>

        {countdown.isStarted && (
          <p className="mt-3 rounded-full bg-white/80 px-3 py-1 font-mono text-xs font-medium text-emerald-700 backdrop-blur-sm">
            Sự kiện đã chính thức diễn ra!
          </p>
        )}

        {/* Nút CTA tối giản */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 [animation-delay:380ms] animate-fade-up sm:mt-10">
          <button
            type="button"
            onClick={() => scrollToSection("rsvp")}
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            Xác nhận tham dự
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("invitation")}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-md transition hover:border-slate-300 hover:bg-white hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span>Xem thư mời</span>
            <ArrowDown className="h-4 w-4 animate-bounce-soft" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

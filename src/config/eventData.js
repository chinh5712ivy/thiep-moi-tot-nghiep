// ============================================================================
// CẤU HÌNH TRUNG TÂM SỰ KIỆN
// Chỉnh sửa thông tin sự kiện, thời gian, địa điểm và đường dẫn ảnh tại đây.
// ============================================================================

export const EVENT = {
  graduateName: "Nguyễn Trần Trường Chinh",
  graduateShortName: "Trường Chinh",

  // Giữ nguyên định dạng ISO kèm múi giờ +07:00 để đồng hồ đếm ngược,
  // khoảng thời gian hiển thị và Google Calendar luôn chuẩn giờ Việt Nam.
  startDateTime: "2026-12-20T10:30:00+07:00",
  endDateTime: "2026-12-20T12:30:00+07:00",

  venueName: "Trung tâm Hội nghị tỉnh Gia Lai",
  venueAddress: "Số 01 Nguyễn Tất Thành, phường Quy Nhơn, tỉnh Gia Lai.",
  phone: "0358 245 575",

  // Ảnh minh họa & nền đã tạo sẵn trong public/images/
  heroImage: "/images/fptu.png",
  venueImage: "/images/tthn.png",
  backdropImage: "/images/ambient-backdrop.jpg",

  // Chừa sẵn 3 khung ảnh kỷ niệm: đặt file ảnh trong public/images/
  // và dùng đường dẫn bắt đầu bằng /images/... để Vite/Vercel phục vụ đúng.
  memories: [
    {
      src: "/images/QE180191 5789.jpg",
      fileName: "public/images/QE180191 5789.jpg",
      alt: "Ảnh chân dung tốt nghiệp của Nguyễn Trần Trường Chinh",
      objectPosition: "object-[center_20%]",
    },
    {
      src: "/images/R.FILM(1)03943.jpg",
      fileName: "public/images/R.FILM(1)03943.jpg",
      alt: "Khoảnh khắc kỷ niệm cùng bạn bè trên giảng đường",
    },
    {
      src: "/images/_HYT2807.jpg",
      fileName: "public/images/_HYT2807.jpg",
      alt: "Kỷ niệm đáng nhớ cùng gia đình và thầy cô",
    },
  ],

  calendarEventTitle: "Lễ Tốt Nghiệp – Nguyễn Trần Trường Chinh",
  calendarEventDetails:
    "Trân trọng kính mời bạn đến chung vui trong buổi Lễ Tốt Nghiệp của Nguyễn Trần Trường Chinh.",

  // Nhạc nền YouTube (hỗ trợ mọi định dạng link youtube.com, youtu.be, shorts)
  music: {
    title: "Nhạc nền lễ tốt nghiệp",
    youtubeUrl: "https://youtu.be/488ceQWoGGw?si=segl8CpTbY6dW7dW",
    loop: true, // Luôn lặp lại khi hết bài
    autoplayOnLoad: true, // Tự phát ngay khi vào link (nếu trình duyệt cho phép)
    volume: 20, // Điều chỉnh âm lượng tại đây (từ 0 đến 100)
  },
};

const VIETNAM_TZ = "Asia/Ho_Chi_Minh";

export function getEventDateDisplay(isoString = EVENT.startDateTime) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: VIETNAM_TZ,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function getEventTimeDisplay(isoString = EVENT.startDateTime) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: VIETNAM_TZ,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function getTimeRemaining(targetIso = EVENT.startDateTime, nowMs = Date.now()) {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: false };
  }

  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);

  return {
    totalMs: diff,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isStarted: diff === 0,
  };
}

export function getGoogleMapsUrl(
  venueName = EVENT.venueName,
  venueAddress = EVENT.venueAddress
) {
  return `https://maps.app.goo.gl/DGpmwzeQZijeZMs38`;
}

function toGoogleCalendarUtc(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function getGoogleCalendarUrl(event = EVENT) {
  const startUtc = toGoogleCalendarUtc(event.startDateTime);
  const endUtc = toGoogleCalendarUtc(event.endDateTime);

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.calendarEventTitle,
    dates: `${startUtc}/${endUtc}`,
    details: event.calendarEventDetails,
    location: `${event.venueName}, ${event.venueAddress}`,
    ctz: VIETNAM_TZ,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getTelHref(phone = EVENT.phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function getNormalizedVolume(volume = EVENT.music?.volume) {
  const num = Number(volume);
  if (!Number.isFinite(num)) return 50;
  return Math.min(100, Math.max(0, Math.round(num)));
}

export function extractYouTubeId(url = EVENT.music?.youtubeUrl) {
  if (!url) return "";
  const trimmed = String(url).trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      return parsed.pathname.split("/").filter(Boolean)[0] || "";
    }

    if (host.endsWith("youtube.com")) {
      const vParam = parsed.searchParams.get("v");
      if (vParam) return vParam;

      const segments = parsed.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live", "v"].includes(segments[0])) {
        return segments[1] || "";
      }
    }
  } catch {
    return "";
  }

  return "";
}

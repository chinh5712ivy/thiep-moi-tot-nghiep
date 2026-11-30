# Changelog

## [2.4.3] - 2026-11-28
### Changed
- `InvitationLetter.jsx`: căn chỉnh lại 3 khung kỷ niệm thành lưới 3 cột đều nhau (`grid-cols-1 sm:grid-cols-3`, `aspect-square`) để 2 ảnh memory có kích thước bằng hệt ảnh chân dung; chuyển nhãn tag lên góc trên để tiêu đề tiếng Việt hiển thị trọn vẹn và hỗ trợ `objectPosition`.
- `eventData.js`: sửa đường dẫn `memories[].src` từ `public/images/...` sang `/images/...` để Vite/Vercel phục vụ đúng ảnh thật, kèm `objectPosition: "object-[center_20%]"` cho ảnh chân dung đứng.

## [2.4.2] - 2026-11-28
### Removed
- Bỏ trường chọn `Mối quan hệ` khỏi `RsvpForm.jsx` (cùng `RELATIONSHIPS`, `ChevronDown` và cập nhật hướng dẫn cột Google Sheets thành `timestamp | name | attendance | message`).

## [2.4.1] - 2026-11-28
### Removed
- Bỏ badge `EPOCH 4/4 COMPLETED • CLASS OF 2026` khỏi `HeroSection.jsx` và `statusBadge` khỏi `eventData.js`.

## [2.4.0] - 2026-11-28
### Changed
- Chuyển toàn bộ bảng màu nền và điểm nhấn sang tông **Xanh - Trắng chủ đề AI** (`#F4F8FF` → `#EBF3FF`, `--color-accent: #2563EB`, lưới chấm xanh `#93C5FD`, các quầng sáng `sky-200`, `blue-200`, `cyan-200` trong `App.jsx` và `HeroSection.jsx`).
- Tạo mới ảnh nền `public/images/ambient-backdrop.jpg` theo chủ đề AI xanh-trắng tinh khiết (loại bỏ tông vàng ấm cũ).

## [2.3.1] - 2026-11-28
### Changed
- `eventData.js`: thêm `autoplayOnLoad: true`, `loop: true`, `volume: 50` (0–100) kèm hàm `getNormalizedVolume()` để dễ chỉnh âm lượng và hành vi phát nhạc tại một chỗ.
- `MusicPlayer.jsx`: bật `autoplay: 1` và thử phát có tiếng ngay khi player sẵn sàng; áp dụng lại âm lượng cấu hình ở `onReady`, `PLAYING` và `ENDED`; giữ listener tương tác đầu tiên cho tới khi nhạc thực sự chạy để không hụt phát trên mạng chậm mobile.

## [2.3.0] - 2026-11-28
### Added
- `eventData.js`: thêm cấu hình `music` (link YouTube `https://youtu.be/488ceQWoGGw?si=segl8CpTbY6dW7dW`, âm lượng, lặp lại) và hàm `extractYouTubeId()` hỗ trợ các dạng link `youtu.be`, `youtube.com/watch`, `shorts`, `embed`.
- `MusicPlayer.jsx` & `App.jsx`: thêm nút pill kính mờ góc dưới bên phải hiển thị sóng âm chuyển động khi phát, tự động phát nhạc nền YouTube ở lần chạm/click đầu tiên trên trang và hỗ trợ bật/tắt 1 chạm.
- `index.css` & `ThankYouFooter.jsx`: thêm animation `equalizer` cho sóng âm và tăng `pb-24` trên mobile ở footer để nút nhạc không che chữ cuối trang.

## [2.2.0] - 2026-11-28
### Added
- Tạo sẵn 3 ảnh minh họa/nền bằng AI trong `public/images/`: `university-illustration.png` (Hero), `campus-venue.jpg` (Địa điểm), `ambient-backdrop.jpg` (Nền trừu tượng phía sau thẻ kính mờ).
- Bổ sung 3 khung ảnh kỷ niệm (Memory Bento) trong `InvitationLetter.jsx` và cấu hình `memories` trong `eventData.js` để dễ dàng chèn ảnh chân dung/kỷ yếu thật (`portrait.jpg`, `memory-1.jpg`, `memory-2.jpg`), có khung fallback thanh lịch khi chưa có file ảnh.
- Nâng cấp nền trong `App.jsx`: thêm lớp ảnh `ambient-backdrop.jpg`, đường ray dọc kiến trúc `max-w-3xl` và quầng sáng thứ 3 ở cuối trang.
- Chèn ảnh khuôn viên vào thẻ Địa điểm trong `TimelineLocation.jsx` và sắp xếp lại Bento Grid 2 hàng cân đối.

## [2.1.0] - 2026-11-28
### Changed
- `App.jsx` & `index.css`: chuyển sang hệ thống nền 3 lớp trên tông `#F8FAFC` gồm lớp Dot Grid cố định (`opacity-40`) và 2 khối Ambient Glow (`bg-amber-200/30`, `bg-indigo-200/30`, `blur-3xl`) được cắt gọn trong `fixed inset-0 z-0 overflow-hidden`, tách biệt với `<main className="relative z-10">`.
- `HeroSection.jsx`: bỏ lớp phủ dày toàn màn hình, giữ ảnh trong trẻo ở phần giữa và bổ sung dải chuyển sắc 28% đáy ảnh hòa tan mượt vào `#F8FAFC`.
- `InvitationLetter.jsx`, `TimelineLocation.jsx`, `RsvpForm.jsx`, `ThankYouFooter.jsx`: nâng cấp bề mặt thẻ sang kính mờ bán trong suốt `bg-white/75 backdrop-blur-md` với viền `border-slate-200/80`.

## [2.0.1] - 2026-11-28
### Changed
- `eventData.js`: cập nhật khung giờ sự kiện sang `10:30 - 12:30` (`2026-12-20T10:30:00+07:00` → `2026-12-20T12:30:00+07:00`) để đồng bộ đồng hồ đếm ngược, thông tin hiển thị và Google Calendar; bỏ mảng `timeline` chi tiết không còn dùng.
- `TimelineLocation.jsx`: tinh gọn phần Lịch trình & Địa điểm để chỉ hiển thị Ngày, Thời gian (`10:30 - 12:30`), Địa điểm và Số điện thoại liên hệ kèm các nút thao tác.

## [2.0.0] - 2026-11-28
### Changed
- Redesign toàn bộ UI/UX sang phong cách **Tech & AI Milestone (Light Mode kiểu Apple / Vercel)** trên nền `#FAFAFA` chấm lưới (`.bg-dot-grid`), bảng màu `#0F172A` / `#475569` / `#E2E8F0` / `#4338CA` và bộ font `Be Vietnam Pro` + `JetBrains Mono`.
- Gom toàn bộ cấu hình ngày giờ, địa điểm, lịch trình và helper sinh link Google Maps / Google Calendar / đồng hồ đếm ngược vào [src/config/eventData.js](file:///e:/du-an-ma/src/config/eventData.js) (xóa `src/config.js`).
- `HeroSection.jsx`: thêm badge trạng thái `EPOCH 4/4 COMPLETED • CLASS OF 2026` với chấm xanh nhấp nháy, tiêu đề đậm hiện đại, đồng hồ đếm ngược thời gian thực 4 ô kính mờ (`NGÀY`, `GIỜ`, `PHÚT`, `GIÂY`), nút CTA cuộn mượt.
- `InvitationLetter.jsx`: thẻ phong cách release note với 3 chấm xám tối giản, nhãn `release_notes / graduation_2026.md` và giữ nguyên lời mời tiếng Việt rõ ràng, dễ đọc.
- `TimelineLocation.jsx`: lịch trình dạng pipeline dọc với mốc giờ Monospace (`[08:00]`, `[09:00]`, `[10:30]`), kèm Bento Grid 2 cột gồm nút sao chép địa chỉ (đổi sang "Đã sao chép" trong 2 giây) và nút thêm vào Google Calendar.
- `RsvpForm.jsx`: thiết kế phẳng đồng bộ Bento Grid, 2 thẻ chọn trạng thái tham dự lớn dễ chạm trên điện thoại, giữ nguyên logic `handleSubmit` gửi Google Apps Script.
- `ThankYouFooter.jsx`: footer tối giản với đường kẻ mảnh và dòng chữ ký Monospace.

## [1.0.1] - 2026-11-28
### Changed
- `HeroSection.jsx`: dùng `min-h-dvh` thay cho `min-h-screen` và điều chỉnh padding dưới (`pb-28 sm:py-24`) để tránh nút cuộn xuống bị che bởi thanh địa chỉ hoặc sát nội dung trên màn hình điện thoại nhỏ.
- `InvitationLetter.jsx`: bỏ `text-justify` trên mobile, căn trái tự nhiên để dễ đọc hơn trên màn hình hẹp.

## [1.0.0] - 2026-11-22
### Added
- Khởi tạo landing page thiệp mời Lễ Tốt Nghiệp (Vite + React + Tailwind CSS v4 + lucide-react).
- 5 component: `HeroSection`, `InvitationLetter`, `TimelineLocation`, `RsvpForm`, `ThankYouFooter`.
- `src/config.js` gom toàn bộ thông tin sự kiện (tên, ngày, địa điểm, SĐT, lịch trình) để chỉnh sửa tại một chỗ.
- Form RSVP gửi `POST` tới Google Apps Script webhook (`GOOGLE_SCRIPT_URL`), có chế độ mô phỏng khi chưa cấu hình.

### Reasoning
- Tailwind v4 qua `@tailwindcss/vite` giảm số file cấu hình (không cần `tailwind.config.js`/`postcss.config.js`).
- Request RSVP dùng `text/plain` + `no-cors` để tránh lỗi CORS preflight đặc thù của Apps Script.

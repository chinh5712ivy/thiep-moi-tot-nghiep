# Graduation Ceremony – Thiệp mời Lễ Tốt Nghiệp

## Khởi tạo từ đầu (tham khảo)
```bash
npm create vite@latest du-an-ma -- --template react
cd du-an-ma
npm install
npm install lucide-react
npm install -D tailwindcss @tailwindcss/vite
```
Sau đó thêm `tailwindcss()` vào `vite.config.js` và `@import "tailwindcss";` vào `src/index.css`.

## Chạy dự án này
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # xuất ra dist/
```

## Tùy chỉnh
- Thông tin sự kiện, ngày giờ đếm ngược, link Google Calendar, ảnh & nhạc nền (`EVENT.music.youtubeUrl`, `volume` 0–100, `loop`, `autoplayOnLoad`): `src/config/eventData.js`
- Lời mời: `LETTER_PARAGRAPHS` trong `src/components/InvitationLetter.jsx`
- Ảnh minh họa & nền đã có sẵn trong `public/images/` (`university-illustration.png`, `campus-venue.jpg`, `ambient-backdrop.jpg`). Để thêm ảnh chân dung/kỷ niệm thật, đặt các file `portrait.jpg`, `memory-1.jpg`, `memory-2.jpg` vào `public/images/`
- Google Sheets: xem hướng dẫn đầu file `src/components/RsvpForm.jsx`, dán URL vào `GOOGLE_SCRIPT_URL`

## Deploy Vercel
Import repo trên vercel.com → Framework Preset: **Vite** → Build: `npm run build`, Output: `dist`.

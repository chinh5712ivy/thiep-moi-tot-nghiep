import { useState } from "react";
import {
  CheckCircle2,
  Frown,
  Heart,
  Loader2,
  PartyPopper,
  Send,
} from "lucide-react";
import { EVENT, getEventDateDisplay } from "../config/eventData.js";

/*
 * KẾT NỐI GOOGLE SHEETS (Google Apps Script Webhook)
 * 1. Tạo Google Sheet, hàng 1 đặt tiêu đề: timestamp | name | attendance | message
 * 2. Extensions > Apps Script, dán đoạn mã sau rồi Save:
 *
 *    function doPost(e) {
 *      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *      var d = JSON.parse(e.postData.contents);
 *      sheet.appendRow([new Date(), d.name, d.attendance, d.message]);
 *      return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
 *        .setMimeType(ContentService.MimeType.JSON);
 *    }
 *
 * 3. Deploy > New deployment > Web app; Execute as: Me; Who has access: Anyone.
 * 4. Copy URL "/exec" và dán vào GOOGLE_SCRIPT_URL bên dưới.
 */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzZlp650gWdRq3IRQf-RRKAnphV2ppgnL2bJVW48ISQQL1zQB84v4UtLtZzwItglhRn/exec";

const ATTENDANCE_OPTIONS = [
  { value: "yes", label: "Chắc chắn tham dự", icon: PartyPopper },
  { value: "no", label: "Rất tiếc không thể tham dự", icon: Frown },
];

const INITIAL_FORM = {
  name: "",
  attendance: "yes",
  message: "",
};

export default function RsvpForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [submittedAttendance, setSubmittedAttendance] = useState("yes");

  const eventDate = getEventDateDisplay(EVENT.startDateTime);

  const updateField = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;

    const name = form.name.trim();
    if (!name) {
      setError("Vui lòng nhập họ và tên của bạn.");
      return;
    }

    setError("");
    setStatus("loading");

    const payload = {
      name,
      attendance: form.attendance === "yes" ? "Chắc chắn tham dự" : "Không thể tham dự",
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (GOOGLE_SCRIPT_URL) {
        // text/plain tránh preflight CORS; no-cors vì Apps Script redirect sang domain khác
        // nên response là opaque — request vẫn được ghi vào Sheet.
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
      } else {
        // Chưa cấu hình webhook: mô phỏng để xem trước giao diện.
        console.warn("[RSVP] GOOGLE_SCRIPT_URL chưa được cấu hình. Dữ liệu:", payload);
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }

      setSubmittedName(name);
      setSubmittedAttendance(form.attendance);
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      console.error("[RSVP] Gửi thất bại:", err);
      setStatus("error");
      setError("Không thể gửi lúc này. Vui lòng kiểm tra kết nối mạng và thử lại.");
    }
  };

  return (
    <section id="rsvp" className="w-full scroll-mt-6 px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            RSVP // CONFIRMATION
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Xác nhận tham dự
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Hãy cho {EVENT.graduateShortName} biết bạn có thể đến chung vui nhé, và đừng quên gửi đôi lời chúc!
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-md sm:p-8">
          {status === "success" ? (
            <div className="animate-fade-up flex flex-col items-center py-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink">
                Cảm ơn {submittedName}!
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                {submittedAttendance === "yes"
                  ? `Lời chúc của bạn đã được ghi nhận. Hẹn gặp bạn tại buổi lễ vào ngày ${eventDate} nhé!`
                  : `Tiếc quá vì bạn không thể đến, nhưng tình cảm của bạn đã được gửi trọn vẹn tới ${EVENT.graduateShortName}.`}
              </p>
              <Heart className="mt-5 h-5 w-5 fill-blue-100 text-accent" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-xl border border-line bg-slate-50 px-4 py-2 text-sm font-medium text-ink transition hover:bg-slate-100"
              >
                Gửi thêm một lời chúc khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="rsvp-name" className="mb-2 block text-sm font-medium text-ink">
                  Họ và tên <span className="text-accent">*</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={form.name}
                  onChange={updateField("name")}
                  placeholder="Nhập họ và tên của bạn"
                  className="w-full rounded-xl border border-line bg-slate-50/60 px-4 py-3 text-base text-ink placeholder:text-slate-400 transition focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/10"
                />
              </div>

              <fieldset>
                <legend className="mb-2 block text-sm font-medium text-ink">
                  Bạn sẽ tham dự chứ?
                </legend>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {ATTENDANCE_OPTIONS.map(({ value, label, icon: Icon }) => {
                    const active = form.attendance === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setForm((prev) => ({ ...prev, attendance: value }))}
                        className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-3.5 text-center transition focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600/15 sm:flex-row sm:justify-start sm:p-4 sm:text-left ${
                          active
                            ? "border-accent bg-blue-50/60 text-ink ring-1 ring-accent"
                            : "border-line bg-slate-50/50 text-muted hover:border-slate-300 hover:bg-white"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                            active
                              ? "border-blue-200 bg-white text-accent"
                              : "border-slate-200 bg-white text-slate-500"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium leading-snug sm:text-sm">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="rsvp-message" className="mb-2 block text-sm font-medium text-ink">
                  Lời chúc gửi tới {EVENT.graduateShortName}
                </label>
                <textarea
                  id="rsvp-message"
                  rows={4}
                  maxLength={1000}
                  value={form.message}
                  onChange={updateField("message")}
                  placeholder="Viết đôi lời chúc mừng..."
                  className="w-full resize-none rounded-xl border border-line bg-slate-50/60 px-4 py-3 text-base text-ink placeholder:text-slate-400 transition focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/10"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Đang gửi...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Gửi xác nhận</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

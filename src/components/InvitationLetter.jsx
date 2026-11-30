import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { EVENT, getEventDateDisplay } from "../config/eventData.js";

// Chỉnh sửa lời mời tại đây — mỗi phần tử là một đoạn văn.
const LETTER_GREETING = "Thân gửi gia đình, anh chị và những người bạn đáng quý,";

const LETTER_PARAGRAPHS = [
  "Sau những năm tháng miệt mài trên giảng đường, với biết bao buổi học, những đêm thức trắng ôn thi và cả những kỷ niệm không thể nào quên, cuối cùng hành trình sinh viên của mình đã chính thức khép lại để mở ra một chương mới.",
  "Cảm ơn bạn vì đã luôn xuất hiện, đồng hành và trở thành một phần ý nghĩa trong quãng thời gian vừa qua của mình. Cảm ơn các anh các chị đã nâng đỡ, chỉ bảo và cho những lời khuyên hữu ích trong suốt thời gian vừa qua.",
  "Nhìn lại quãng thời gian đã qua ấy, mình thực sự biết ơn tình cảm mà mọi người đã luôn dành cho mình.",
  "Vì thế, mình rất mong được đón tiếp mọi người đến chung vui trong buổi lễ tốt nghiệp — để cùng nhau trò chuyện và chụp vài tấm ảnh kỷ niệm là ngày hôm đó đã đủ trọn vẹn rồi.",
  "Hẹn gặp mọi người tại buổi lễ nhé!",
];

function MemoryCard({ item, className = "" }) {
  const [missing, setMissing] = useState(false);

  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 shadow-sm backdrop-blur-md ${className}`}
    >
      {missing ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-50/90 via-white/85 to-blue-50/70 p-4 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-accent shadow-2xs">
            <ImagePlus className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-xs font-semibold text-ink sm:text-sm">{item.title}</p>
          <p className="mt-1 break-all font-mono text-[10px] text-slate-400">
            {item.fileName}
          </p>
        </div>
      ) : (
        <>
          <img
            src={encodeURI(item.src)}
            alt={item.alt}
            loading="lazy"
            className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${
              item.objectPosition || "object-center"
            }`}
            onError={() => setMissing(true)}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900/45 via-slate-900/10 to-transparent"
          />
          <span className="absolute left-3 top-3 rounded-md bg-slate-900/65 px-2 py-0.5 font-mono text-[10px] text-white/95 backdrop-blur-sm">
            {item.tag}
          </span>
          <figcaption className="absolute inset-x-3 bottom-3">
            <span className="inline-block max-w-full truncate rounded-lg border border-white/40 bg-white/80 px-2.5 py-1 text-xs font-medium text-ink shadow-2xs backdrop-blur-md">
              {item.title}
            </span>
          </figcaption>
        </>
      )}
    </figure>
  );
}

export default function InvitationLetter() {
  const eventDate = getEventDateDisplay(EVENT.startDateTime);

  return (
    <section id="invitation" className="w-full scroll-mt-4 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl space-y-6">
        <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 shadow-sm backdrop-blur-md">
          {/* Thanh tiêu đề mô phỏng tài liệu kỹ thuật / Release Note */}
          <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 bg-slate-50/60 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </div>
            <span className="truncate font-mono text-[11px] text-slate-500 sm:text-xs">
              release_notes / graduation_2026.md
            </span>
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-12">
            <header className="border-b border-slate-100 pb-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Thư mời tốt nghiệp
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Một hành trình khép lại
              </h2>
            </header>

            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-slate-700 sm:text-base sm:leading-7">
              <p className="font-semibold text-ink">{LETTER_GREETING}</p>
              {LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <footer className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm text-muted">Thân thương,</p>
                <p className="mt-1 text-lg font-bold text-ink">{EVENT.graduateName}</p>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Published · {eventDate}
              </span>
            </footer>
          </div>
        </article>

        {/* Bento Gallery kỷ niệm (chừa sẵn 3 khung để thay ảnh thật vào public/images/) */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              MOMENTS // 2022 – 2026
            </span>
            <span className="text-xs text-muted">Khoảnh khắc kỷ niệm</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {EVENT.memories.map((item) => (
              <MemoryCard
                key={item.tag}
                item={item}
                className="aspect-square"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

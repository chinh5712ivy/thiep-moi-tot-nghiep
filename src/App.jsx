import HeroSection from "./components/HeroSection.jsx";
import InvitationLetter from "./components/InvitationLetter.jsx";
import TimelineLocation from "./components/TimelineLocation.jsx";
import RsvpForm from "./components/RsvpForm.jsx";
import ThankYouFooter from "./components/ThankYouFooter.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";
import { EVENT } from "./config/eventData.js";

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F4F8FF] text-ink">
      {/* Lớp nền cố định chủ đề AI Xanh - Trắng: Ảnh sóng AI mờ + Dot Grid xanh + Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F4F8FF] to-[#EBF3FF]" />
        <img
          src={EVENT.backdropImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div
          className="absolute inset-0 opacity-55"
          style={{
            backgroundImage: "radial-gradient(#93c5fd 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="mx-auto hidden h-full max-w-3xl border-x border-sky-200/60 lg:block" />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sky-200/45 blur-3xl" />
        <div className="absolute top-1/2 -right-24 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-200/35 blur-3xl" />
        <div className="absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-cyan-200/35 blur-3xl" />
      </div>

      {/* Toàn bộ nội dung nổi lên trên lớp nền */}
      <main className="relative z-10">
        <HeroSection />
        <InvitationLetter />
        <TimelineLocation />
        <RsvpForm />
        <ThankYouFooter />
      </main>

      <MusicPlayer />
    </div>
  );
}

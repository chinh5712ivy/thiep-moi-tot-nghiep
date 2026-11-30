import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Music, Pause, Play } from "lucide-react";
import { EVENT, extractYouTubeId, getNormalizedVolume } from "../config/eventData.js";

const YOUTUBE_API_SRC = "https://www.youtube.com/iframe_api";
const EQUALIZER_BARS = [
  { delay: "0ms" },
  { delay: "180ms" },
  { delay: "360ms" },
  { delay: "120ms" },
];

// Tải YouTube IFrame API một lần duy nhất, an toàn với React StrictMode.
function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.reject();
  if (window.YT?.Player) return Promise.resolve(window.YT);

  if (!window.__ytApiPromise) {
    window.__ytApiPromise = new Promise((resolve, reject) => {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        resolve(window.YT);
      };

      const existingScript = document.querySelector(`script[src="${YOUTUBE_API_SRC}"]`);
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = YOUTUBE_API_SRC;
        script.async = true;
        script.onerror = () => reject(new Error("Không thể tải YouTube IFrame API"));
        document.head.appendChild(script);
      }
    });
  }

  return window.__ytApiPromise;
}

export default function MusicPlayer() {
  const videoId = extractYouTubeId(EVENT.music?.youtubeUrl);
  const targetVolume = getNormalizedVolume(EVENT.music?.volume);
  const shouldLoop = EVENT.music?.loop !== false;
  const shouldAutoplay = EVENT.music?.autoplayOnLoad !== false;

  const playerMountRef = useRef(null);
  const playerRef = useRef(null);
  const readyRef = useRef(false);
  const hasPlayedOnceRef = useRef(false);
  const userPausedRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const bufferingTimeoutRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [trackTitle, setTrackTitle] = useState(EVENT.music?.title || "Nhạc nền");

  const clearBufferingTimeout = useCallback(() => {
    if (bufferingTimeoutRef.current) {
      clearTimeout(bufferingTimeoutRef.current);
      bufferingTimeoutRef.current = null;
    }
  }, []);

  const applyVolume = useCallback(
    (player) => {
      try {
        player?.unMute?.();
        player?.setVolume?.(targetVolume);
      } catch {
        // Bỏ qua nếu player chưa sẵn sàng
      }
    },
    [targetVolume]
  );

  const startPlayback = useCallback(
    (showSpinner = true) => {
      const player = playerRef.current;
      if (!player || !readyRef.current) {
        pendingPlayRef.current = true;
        if (showSpinner) setIsBuffering(true);
        return;
      }

      try {
        applyVolume(player);
        player.playVideo?.();
        if (showSpinner) {
          setIsBuffering(true);
          clearBufferingTimeout();
          // Tránh kẹt spinner nếu trình duyệt chặn phát ngoài thao tác chạm trực tiếp
          bufferingTimeoutRef.current = setTimeout(() => {
            setIsBuffering(false);
          }, 3000);
        }
      } catch {
        setIsBuffering(false);
      }
    },
    [applyVolume, clearBufferingTimeout]
  );

  useEffect(() => {
    if (!videoId) return undefined;

    let cancelled = false;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !playerMountRef.current) return;

        // Xóa node mount cũ trước khi tạo player mới (an toàn với StrictMode)
        playerMountRef.current.innerHTML = "";
        const mountEl = document.createElement("div");
        playerMountRef.current.appendChild(mountEl);

        playerRef.current = new YT.Player(mountEl, {
          width: "200",
          height: "200",
          videoId,
          playerVars: {
            autoplay: shouldAutoplay ? 1 : 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            playsinline: 1,
            rel: 0,
            loop: shouldLoop ? 1 : 0,
            ...(shouldLoop ? { playlist: videoId } : {}),
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              readyRef.current = true;
              applyVolume(event.target);

              const ytTitle = event.target.getVideoData?.()?.title;
              if (ytTitle) setTrackTitle(ytTitle);

              // Thử tự phát ngay khi vừa mở trang hoặc khi người dùng đã chạm trước lúc API sẵn sàng
              if ((shouldAutoplay && !userPausedRef.current) || pendingPlayRef.current) {
                pendingPlayRef.current = false;
                event.target.playVideo?.();
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const state = event.data;
              const YTState = window.YT?.PlayerState;

              if (state === YTState?.PLAYING) {
                clearBufferingTimeout();
                applyVolume(event.target);
                hasPlayedOnceRef.current = true;
                setIsPlaying(true);
                setIsBuffering(false);
                const ytTitle = event.target.getVideoData?.()?.title;
                if (ytTitle) setTrackTitle(ytTitle);
              } else if (state === YTState?.PAUSED) {
                clearBufferingTimeout();
                setIsPlaying(false);
                setIsBuffering(false);
              } else if (state === YTState?.BUFFERING) {
                if (!userPausedRef.current) setIsBuffering(true);
              } else if (state === YTState?.ENDED) {
                if (shouldLoop) {
                  event.target.seekTo?.(0, true);
                  applyVolume(event.target);
                  event.target.playVideo?.();
                } else {
                  clearBufferingTimeout();
                  setIsPlaying(false);
                  setIsBuffering(false);
                }
              }
            },
            onError: () => {
              if (cancelled) return;
              clearBufferingTimeout();
              setHasError(true);
              setIsPlaying(false);
              setIsBuffering(false);
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      });

    return () => {
      cancelled = true;
      readyRef.current = false;
      pendingPlayRef.current = false;
      clearBufferingTimeout();
      try {
        playerRef.current?.destroy?.();
      } catch {
        // Bỏ qua lỗi dọn dẹp khi unmount
      }
      playerRef.current = null;
    };
  }, [videoId, shouldLoop, shouldAutoplay, applyVolume, clearBufferingTimeout]);

  // Nếu trình duyệt chặn tự phát lúc mới mở link, phát ngay khi người dùng chạm/click/bấm phím
  // và giữ listener cho đến khi nhạc thực sự chạy (hoặc người dùng tự bấm tạm dừng).
  useEffect(() => {
    if (!videoId || hasError) return undefined;

    const handleUserActivation = (event) => {
      if (hasPlayedOnceRef.current || userPausedRef.current) return;
      if (event.target?.closest?.("[data-music-toggle]")) return;

      startPlayback(false);
    };

    window.addEventListener("click", handleUserActivation, { passive: true });
    window.addEventListener("touchend", handleUserActivation, { passive: true });
    window.addEventListener("keydown", handleUserActivation);

    return () => {
      window.removeEventListener("click", handleUserActivation);
      window.removeEventListener("touchend", handleUserActivation);
      window.removeEventListener("keydown", handleUserActivation);
    };
  }, [videoId, hasError, startPlayback]);

  if (!videoId) return null;

  const handleToggle = () => {
    if (hasError) {
      window.open(EVENT.music?.youtubeUrl, "_blank", "noopener,noreferrer");
      return;
    }

    if (!readyRef.current || !playerRef.current) {
      pendingPlayRef.current = !pendingPlayRef.current;
      userPausedRef.current = !pendingPlayRef.current;
      setIsBuffering(pendingPlayRef.current);
      return;
    }

    if (isPlaying) {
      userPausedRef.current = true;
      pendingPlayRef.current = false;
      setIsBuffering(false);
      playerRef.current.pauseVideo?.();
    } else {
      userPausedRef.current = false;
      startPlayback(true);
    }
  };

  return (
    <>
      {/* Trình phát YouTube ẩn kích thước thực (tránh bị iOS/Chrome chặn phát khi 0x0 hoặc display:none) */}
      <div
        aria-hidden="true"
        ref={playerMountRef}
        className="pointer-events-none fixed bottom-0 right-0 -z-10 h-52 w-52 overflow-hidden opacity-0"
      />

      {/* Nút pill kính mờ góc dưới bên phải */}
      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-50 sm:bottom-6 sm:right-6">
        <button
          type="button"
          data-music-toggle
          onClick={handleToggle}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Tạm dừng nhạc nền" : "Phát nhạc nền"}
          className="group flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white/80 py-1.5 pl-1.5 pr-3.5 shadow-md backdrop-blur-md transition hover:border-slate-300 hover:bg-white hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          {/* Biểu tượng sóng âm khi phát / Icon Music khi tạm dừng */}
          <span
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
              isPlaying
                ? "border-blue-200 bg-blue-50 text-accent"
                : "border-slate-200/80 bg-slate-50 text-slate-700 group-hover:text-ink"
            }`}
          >
            {isBuffering && !isPlaying ? (
              <Loader2 className="h-4 w-4 animate-spin text-accent" aria-hidden="true" />
            ) : isPlaying ? (
              <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
                {EQUALIZER_BARS.map((bar, idx) => (
                  <span
                    key={idx}
                    style={{ animationDelay: bar.delay }}
                    className="h-full w-[2.5px] origin-bottom rounded-full bg-accent animate-equalizer"
                  />
                ))}
              </span>
            ) : (
              <>
                <Music className="h-4 w-4" aria-hidden="true" />
                {!hasError && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                  </span>
                )}
              </>
            )}
          </span>

          {/* Nhãn trạng thái & tên bài hát */}
          <span className="flex max-w-[132px] flex-col text-left sm:max-w-[170px]">
            <span className="flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              <span className={isPlaying ? "text-accent" : ""}>
                {hasError ? "OPEN YT" : isPlaying ? "PLAYING" : "CHẠM BẬT NHẠC"}
              </span>
            </span>
            <span className="truncate text-xs font-medium text-ink">
              {hasError ? "Mở trên YouTube" : trackTitle}
            </span>
          </span>

          {/* Chỉ báo hành động Play / Pause gọn */}
          <span className="ml-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100/80 text-slate-600 transition group-hover:bg-slate-200/80 group-hover:text-ink">
            {isPlaying ? (
              <Pause className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3 w-3" aria-hidden="true" />
            )}
          </span>
        </button>
      </div>
    </>
  );
}

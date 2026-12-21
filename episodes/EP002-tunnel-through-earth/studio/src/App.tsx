// @ts-nocheck
import { useState, useEffect, useRef, memo } from "react";
import {
  Download,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Captions,
  Clapperboard,
  FileText,
  Mic,
  Upload,
  Copy,
  Check,
  Video,
  X,
  AudioLines,
  ChevronDown,
  Film,
  Square,
} from "lucide-react";
import { draw } from "./film.js";
import { createSfx } from "./sfx.js";
import { scenes, at, clock, total } from "./script.js";
const github = "https://github.com/mehdibha09/new-chanelle";
const Thumbnail = memo(({ idx }) => {
  const ref = useRef(null);
  useEffect(() => {
    const s = scenes[idx];
    draw(
      ref.current,
      s.start +
        s.duration *
          [0, 0.7, 0.34, 0.15, 0.56, 0.23, 0.2, 0.8, 0.69, 0.56, 0.82][idx],
      true,
    );
  }, [idx]);
  return <canvas ref={ref} width="288" height="162" />;
});
function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function Github() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.2c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.97.1-.75.41-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.46-2.31 1.2-3.13-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.19 1.2a11.1 11.1 0 0 1 5.81 0c2.21-1.51 3.19-1.2 3.19-1.2.64 1.6.24 2.78.12 3.08a4.5 4.5 0 0 1 1.2 3.13c0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.16v3.22c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
    </svg>
  );
}
function Brand() {
  return (
    <div className="brand" dir="ltr">
      Builder Studio
      <svg
        width="38"
        height="40"
        viewBox="0 0 40 40"
        strokeLinejoin="round"
        strokeWidth="3.6"
      >
        <path
          d="M3 27L20 36L37 27M3 20L20 29L37 20"
          fill="none"
          stroke="#ff6b17"
          strokeLinecap="round"
        />
        <path d="M3 12L20 3L37 12L20 21Z" fill="#ff6b17" stroke="#ff6b17" />
      </svg>
    </div>
  );
}
export default function App() {
  const canvas = useRef(null),
    player = useRef(null),
    list = useRef(null),
    audio = useRef(null),
    rec = useRef(null),
    ctx = useRef(null),
    sfx = useRef(null),
    pos = useRef(0);
  const [t, T] = useState(0),
    [playing, P] = useState(false),
    [rate, R] = useState(1),
    [cc, C] = useState(false),
    [tab, A] = useState(0),
    [modal, M] = useState(""),
    [full, F] = useState(false),
    [copied, K] = useState(false),
    [src, S] = useState(null),
    [speech, H] = useState(false),
    [mute, U] = useState(false),
    [recording, E] = useState(false),
    [error, B] = useState(""),
    [voices, V] = useState([]);
  const { s, i, beat, b, p } = at(t);
  const seek = (x) => {
    pos.current = Math.max(0, Math.min(x, total));
    T(pos.current);
    if (src) audio.current.currentTime = pos.current;
  };
  function toggle() {
    if (t >= total) seek(0);
    sfx.current?.ensure();
    ctx.current?.ac.resume();
    P(!playing);
  }
  function popup(m) {
    P(false);
    B("");
    M(m);
  }
  function finish(cancel) {
    if (rec.current) {
      rec.current.cancel = cancel;
      rec.current.stop();
      rec.current = null;
    }
    P(false);
    E(false);
  }
  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (player.current.requestFullscreen)
      player.current.requestFullscreen().catch(() => F(!full));
    else F(!full);
  }
  useEffect(() => {
    sfx.current = createSfx();
    return () => {
      sfx.current?.dispose();
      sfx.current = null;
    };
  }, []);
  useEffect(() => {
    sfx.current?.update(t, { playing, mute, index: i, beat: b, progress: p });
  }, [t, playing, mute, i, b, p]);
  useEffect(() => {
    const fn = () => F(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", fn);
    const v = () =>
      V(
        window.speechSynthesis
          ?.getVoices()
          .filter((a) => a.lang.startsWith("ar")) || [],
      );
    v();
    window.speechSynthesis?.addEventListener("voiceschanged", v);
    return () => {
      document.removeEventListener("fullscreenchange", fn);
      window.speechSynthesis?.removeEventListener("voiceschanged", v);
    };
  }, []);
  useEffect(() => {
    const fn = (e) => {
      if (recording) return;
      if (e.key === "Escape") {
        M("");
        F(false);
      }
      if (
        modal ||
        (["INPUT", "SELECT", "BUTTON"].includes(e.target.tagName) &&
          e.key !== " ")
      )
        return;
      if (e.key === " ") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "ArrowRight") seek(t + 5);
      if (e.key === "ArrowLeft") seek(t - 5);
      if (e.key === "f") fullscreen();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  });
  useEffect(() => {
    if (playing && speech && !mute && !recording && voices.length) {
      const u = new SpeechSynthesisUtterance(beat.text);
      u.voice = voices[0];
      u.lang = u.voice.lang;
      u.rate = rate * 1.08;
      speechSynthesis.speak(u);
      return () => speechSynthesis.cancel();
    }
  }, [beat, playing, speech, mute, rate, recording, voices]);
  useEffect(() => {
    draw(canvas.current, t, false, cc);
    let ok = true;
    document.fonts.ready.then(() => {
      if (ok && !playing) draw(canvas.current, t, false, cc);
    });
    return () => {
      ok = false;
    };
  }, [t, cc, playing]);
  useEffect(() => {
    const row = list.current?.querySelector(".active");
    if (row) {
      let el = list.current;
      if (
        row.offsetTop < el.scrollTop ||
        row.offsetTop + row.offsetHeight > el.scrollTop + el.clientHeight
      )
        el.scrollTop = row.offsetTop - 6;
    }
  }, [i, tab, tab ? beat : null]);
  useEffect(() => {
    if (!playing) return;
    const el = audio.current;
    if (src) {
      el.currentTime = pos.current;
      el.playbackRate = rate;
      el.play().catch(() => {});
    }
    // Clocks, not accumulated deltas: one timestamp source, and a timer instead
    // of requestAnimationFrame, so playback cannot stall in a background tab or
    // step backwards when the first frame timestamp precedes this effect.
    const from = pos.current,
      started = performance.now();
    const tick = () => {
      const next = from + ((performance.now() - started) * rate) / 1000;
      pos.current = Math.min(total, Number.isFinite(next) ? Math.max(0, next) : from);
      T(pos.current);
      if (pos.current >= total) {
        if (rec.current) finish(false);
        else P(false);
        return false;
      }
      return true;
    };
    tick();
    const id = setInterval(() => {
      if (!tick()) clearInterval(id);
    }, 1000 / 30);
    return () => {
      clearInterval(id);
      el?.pause();
    };
  }, [playing, rate, src]);
  function record() {
    try {
      const stream = canvas.current.captureStream(30);
      // The sound design always goes into the export; an imported narration is
      // added on top of it, in the same AudioContext.
      const ac = sfx.current?.ensure() ?? new AudioContext();
      if (!ctx.current) ctx.current = { ac, dest: ac.createMediaStreamDestination() };
      const { dest } = ctx.current;
      ac.resume();
      sfx.current?.attach(dest);
      if (src && !mute) {
        if (!ctx.current.node) {
          ctx.current.node = ac.createMediaElementSource(audio.current);
          ctx.current.node.connect(ac.destination);
        }
        ctx.current.node.connect(dest);
      }
      stream.addTrack(dest.stream.getAudioTracks()[0].clone());
      const mimeType = [
        "video/webm;codecs=vp9,opus",
        "video/webm",
        "video/mp4",
      ].find((x) => MediaRecorder.isTypeSupported(x));
      const r = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 5500000,
      });
      let chunks = [];
      r.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      r.onstop = () => {
        stream.getTracks().forEach((x) => x.stop());
        if (!r.cancel)
          save(
            new Blob(chunks, { type: r.mimeType }),
            "EP002." + (r.mimeType.includes("mp4") ? "mp4" : "webm"),
          );
      };
      rec.current = r;
      seek(0);
      draw(canvas.current, 0, false, cc);
      R(1);
      r.start(1000);
      M("");
      E(true);
      P(true);
    } catch {
      B("التصدير غير متاح هنا. جرّب متصفح Chrome على الكمبيوتر.");
    }
  }
  const Btn = (title, Icon, action, cls = "") => (
    <button
      aria-label={title}
      title={title}
      className={"icon " + cls}
      onClick={action}
    >
      <Icon size={21} />
    </button>
  );
  function copy() {
    navigator.clipboard
      .writeText(beat.text)
      .then(() => {
        K(true);
        setTimeout(() => K(false), 1300);
      })
      .catch(() => window.prompt("نسخ النص", beat.text));
  }
  return (
    <>
      <audio
        ref={audio}
        muted={mute}
        src={src?.url}
        onError={() => {
          if (src) {
            S(null);
            B("تعذّر فتح هذا الملف الصوتي");
          }
        }}
      />
      <header>
        <div className="wrap flex items-center justify-between">
          <Brand />
          <div className="flex items-center gap-3" dir="ltr">
            <a
              className="btn primary"
              dir="rtl"
              href="./Builder-Studio-EP002.zip"
              download
            >
              <Download size={18} />
              تحميل المشروع
            </a>
            <a
              className="btn github"
              href={github}
              target="_blank"
              rel="noreferrer"
              title="GitHub"
            >
              <Github />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>
      <main className="wrap">
        <div className="heading">
          <div className="title">
            <span dir="ltr">EP.002</span>
            <h1>ماذا لو حفرت نفقًا عبر الأرض وقفزت فيه؟</h1>
          </div>
          <div className="actions">
            <button className="btn" onClick={() => popup("audio")}>
              <Mic size={17} />
              التعليق الصوتي
            </button>
            <button className="btn" onClick={() => popup("video")}>
              <Video size={19} />
              تصدير الفيديو
            </button>
          </div>
        </div>
        <div className="layout">
          <section className="workspace">
            <div className={"player card " + (full ? "full" : "")} ref={player}>
              <div className="stage" onClick={() => !recording && toggle()}>
                <canvas ref={canvas} width="1920" height="1080" />
                <div className="stamp" dir="ltr">
                  <i />
                  {s.id}
                </div>
              </div>
              <div className="controls" dir="ltr">
                <div className="seek">
                  <div className="bars">
                    {scenes.map((q) => (
                      <div key={q.id} style={{ flex: q.duration }}>
                        <i
                          style={{
                            width:
                              Math.min(
                                100,
                                Math.max(0, ((t - q.start) / q.duration) * 100),
                              ) + "%",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <input
                    aria-label="موضع التشغيل"
                    type="range"
                    min={0}
                    max={540}
                    step="0.01"
                    value={t}
                    disabled={recording}
                    onChange={(e) => seek(+e.target.value)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  {recording ? (
                    <button className="btn" onClick={() => finish(true)}>
                      إلغاء التصدير <Square size={14} />
                    </button>
                  ) : (
                    <>
                      <div className="leftControls">
                        {Btn(
                          playing ? "إيقاف مؤقت" : "تشغيل",
                          playing ? Pause : Play,
                          toggle,
                          "play",
                        )}
                        {Btn(
                          "المشهد السابق",
                          SkipBack,
                          () => seek(scenes[Math.max(i - 1, 0)].start),
                          "skip",
                        )}
                        {Btn(
                          "المشهد التالي",
                          SkipForward,
                          () => seek(scenes[i + 1]?.start ?? 540),
                          "skip",
                        )}
                        {Btn(
                          mute ? "تشغيل الصوت" : "الصوت",
                          mute ? VolumeX : Volume2,
                          () =>
                            src || speech || full ? U(!mute) : popup("audio"),
                          "vol",
                        )}
                        <div className="time">
                          {clock(t)} <span>/ &nbsp;09:00</span>
                        </div>
                      </div>
                      <div className="rightControls">
                        <label className="speed">
                          {rate}× <ChevronDown size={14} />
                          <select
                            aria-label="سرعة التشغيل"
                            value={rate}
                            onChange={(e) => R(+e.target.value)}
                          >
                            {[0.5, 0.75, 1, 1.25, 1.5, 2].map((v) => (
                              <option value={v} key={v}>
                                {v}×
                              </option>
                            ))}
                          </select>
                        </label>
                        {Btn(
                          "الترجمة",
                          Captions,
                          () => C(!cc),
                          cc ? "orange" : "",
                        )}
                        {Btn(
                          "ملء الشاشة",
                          full ? Minimize : Maximize,
                          fullscreen,
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="card quote">
              <div className="flex items-center gap-2">
                <AudioLines className="orange" size={21} />
                <b>نص التعليق الصوتي</b>
                <small>{beat.id}</small>
                <div className="mr-auto">
                  {Btn("نسخ المقطع", copied ? Check : Copy, copy)}
                </div>
              </div>
              <p>{beat.text}</p>
            </div>
          </section>
          <aside className="card">
            <nav>
              <button className={!tab ? "chosen" : ""} onClick={() => A(0)}>
                <Clapperboard size={18} />
                المشاهد <em>11</em>
              </button>
              <button className={tab ? "chosen" : ""} onClick={() => A(1)}>
                <FileText size={18} />
                السكربت
              </button>
            </nav>
            <div className="rows" ref={list}>
              {!tab
                ? scenes.map((q, j) => (
                    <button
                      key={q.id}
                      className={"scene " + (i === j ? "active" : "")}
                      onClick={() => seek(q.start)}
                    >
                      <Thumbnail idx={j} />
                      <div>
                        <div className="meta" dir="rtl">
                          <strong>{q.id}</strong>
                          <small dir="ltr">
                            {clock(q.start)} – {clock(q.start + q.duration)}
                          </small>
                        </div>
                        <b>{q.title}</b>
                      </div>
                    </button>
                  ))
                : scenes.map((q) => (
                    <div className="script" key={q.id}>
                      <h3>{q.title}</h3>
                      {q.beats.map((a) => (
                        <button
                          key={a.id}
                          className={a === beat ? "active" : ""}
                          onClick={() => seek(a.start)}
                        >
                          <small>
                            {clock(a.start)} · {a.id}
                          </small>
                          {a.text}
                        </button>
                      ))}
                    </div>
                  ))}
            </div>
            <footer>
              {!tab ? (
                <>
                  <Film size={17} />
                  مدة الفيديو <strong dir="ltr">09:00</strong>
                </>
              ) : (
                <button
                  onClick={() =>
                    save(
                      new Blob(
                        [
                          scenes
                            .map((q) => q.beats.map((a) => a.text).join("\n"))
                            .join("\n\n"),
                        ],
                        { type: "text/plain" },
                      ),
                      "EP002.txt",
                    )
                  }
                >
                  <Download size={16} />
                  تنزيل النص الكامل
                </button>
              )}
            </footer>
          </aside>
        </div>
      </main>
      {(modal || recording) && (
        <div className="overlay" onClick={() => !recording && M("")}>
          <div
            role="dialog"
            className="dialog card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2>
                {recording
                  ? "جارٍ تصدير الفيديو"
                  : modal === "audio"
                    ? "التعليق الصوتي"
                    : "تصدير الفيديو"}
              </h2>
              {!recording && Btn("إغلاق", X, () => M(""))}
            </div>
            {recording ? (
              <>
                <p>أبقِ الصفحة ظاهرة حتى يكتمل التنزيل.</p>
                <progress value={t} max={540} />
                <p dir="ltr">{clock(t)} / 09:00</p>
                <button className="btn" onClick={() => finish(true)}>
                  إلغاء التصدير
                </button>
              </>
            ) : modal === "audio" ? (
              <>
                <p>
                  أضف تسجيلًا صوتيًا كاملًا يبدأ مع المشهد الأول. يبقى الملف على
                  جهازك ويُضمّن في التصدير.
                </p>
                <label className="btn primary">
                  <Upload size={17} />
                  {src ? src.name : "استيراد ملف صوتي WAV / MP3"}
                  <input
                    hidden
                    type="file"
                    accept="audio/*"
                    onChange={(e) => {
                      let f = e.target.files[0];
                      if (f) {
                        H(false);
                        U(false);
                        S({ url: URL.createObjectURL(f), name: f.name });
                        B("");
                      }
                    }}
                  />
                </label>
                {src ? (
                  <button className="btn" onClick={() => S(null)}>
                    إزالة التسجيل
                  </button>
                ) : (
                  <>
                    <p>
                      {voices.length
                        ? "صوت الجهاز للمعاينة فقط، ولا يُضمّن في التصدير."
                        : "لم يُعثر على صوت عربي للمعاينة في هذا المتصفح."}
                    </p>
                    {voices.length > 0 && (
                      <button
                        className="btn"
                        onClick={() => {
                          H(!speech);
                          U(false);
                          M("");
                        }}
                      >
                        {speech ? "تعطيل" : "تفعيل"} القراءة الآلية
                      </button>
                    )}
                  </>
                )}
              </>
            ) : (
              <>
                <p>
                  تسجيل الحلقة كاملة بدقة 1920 × 1080 بصيغة WebM أو MP4 حسب دعم
                  المتصفح. يستغرق التصدير 9 دقائق. أبقِ هذه الصفحة ظاهرة.
                </p>
                <p>
                  {src && !mute ? "مع التسجيل المستورد" : "بدون صوت"} ·{" "}
                  {cc ? "مع الترجمة" : "بدون ترجمة"}
                </p>
                <button onClick={record} className="btn primary">
                  <Video size={18} />
                  بدء التصدير
                </button>
              </>
            )}
            {error && <p>{error}</p>}
          </div>
        </div>
      )}
    </>
  );
}

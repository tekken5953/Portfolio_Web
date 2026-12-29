"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import {
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Sun,
  Moon,
  Github,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Wifi,
  Layers,
  Radio,
  Code2,
  BatteryFull,
  Users,
  Utensils,
  Shuffle,
  BookmarkCheck,
  Sparkles,
} from "lucide-react";
import { Droid, Terrain } from "./device";
import { controllerScreens } from "./controller-data";
import { github, projects, source, stages, newsCaptures, sleepCover, techBlog } from "./data";
const nav = ["Projects", "About", "Experience", "Skills", "Contact"];
function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, toggle] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const ob = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "0px 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id],footer[id]")
      .forEach((el) => ob.observe(el));
    return () => ob.disconnect();
  }, [pathname]);
  return (
    <header>
      <div className="bar">
        <Link className="word" href="/" aria-label="이재영 홈">
          <span className="brand-icon">
            <Code2 size={19} />
          </span>
          jaeY<span>.</span>
        </Link>
        <nav className={open ? "open" : ""}>
          {nav.map((n) => (
            <a
              key={n}
              className={active === n.toLowerCase() ? "current" : ""}
              href={"/#" + n.toLowerCase()}
              onClick={() => toggle(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="tools">
          <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <button
            aria-label="테마 전환"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun size={18} className="sun" />
            <Moon size={18} className="moon" />
          </button>
          <button
            className="hamb"
            aria-expanded={open}
            aria-label="메뉴"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Shell() {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="system">
      <Header />
    </ThemeProvider>
  );
}
export function Footer() {
  const pathname = usePathname();
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Contact<span>.</span>
        </h2>
        <div className="contact-links" aria-label="연락처">
          <a href="mailto:dlwodud5953@gmail.com">
            <small>Email</small>
            <span>dlwodud5953@gmail.com</span>
          </a>
          <a href="tel:010-4180-5953">
            <small>Phone</small>
            <span>010-4180-5953</span>
          </a>
        </div>
        <div className="footrow">
          <span>이재영 · Android Developer</span>
          <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={techBlog} target="_blank" rel="noopener noreferrer">기술 블로그 ↗</a>
          <a href="#top" aria-label="맨 위로">
            <ArrowUp size={18} />
          </a>
        </div>
        {pathname === "/" && (
          <p className="site-credit">
            <Sparkles size={14} aria-hidden="true" />
            AI를 활용해 개발한 포트폴리오 웹사이트
          </p>
        )}
      </div>
    </footer>
  );
}
export function Phone({ slide = 0 }: { slide?: number }) {
  const capture = slide === 0
    ? sleepCover
    : slide === 1 ? { ...newsCaptures[0], width: 880, height: 1907 } : null;
  return (
    <div className={slide === 0 ? "phone sleep-phone" : "phone"}>
      <div className="screen">
        <div className="camera" />
        {capture ? (
          <Image
            sizes="158px"
            width={capture.width}
            height={capture.height}
            className="actual"
            src={capture.src}
            alt={capture.alt}
          />
        ) : (
          <>
            <div className="status">
              12:08{" "}
              <span>
                <Wifi size={10} />
                <BatteryFull size={12} />
              </span>
            </div>
            <div className="phone-copy">
              <small>SYSTEM / 01</small>
              <strong>
                Android
                <br />
                Native.
              </strong>
            </div>
            <Terrain />
            <div className="androidlogo">
              <Droid />
            </div>
            <div className="screenfoot">
              <span /> ANDROID SYSTEM
            </div>
            <i className="gesture" />
          </>
        )}
      </div>
    </div>
  );
}
function ServicePlanningChart() {
  const stages = [
    { icon: Users, tone: "problem" },
    { icon: Utensils, tone: "plan" },
    { icon: Shuffle, tone: "play" },
    { icon: BookmarkCheck, tone: "result" },
  ];

  return (
    <div className="service-plan-note" aria-label="Lunch Betting 서비스 플로우 차트">
      <div className="service-plan-note-top" aria-hidden="true" />
      <div className="service-plan-paper">
        <div className="service-plan-orbit orbit-a" aria-hidden="true" />
        <div className="service-plan-orbit orbit-b" aria-hidden="true" />
        <div className="service-plan-flow">
          {stages.map((stage, index) => (
            <div className="service-plan-step" key={stage.tone}>
              <div className={`service-plan-node ${stage.tone}`}>
                <stage.icon aria-hidden="true" strokeWidth={1.5} />
              </div>
              {index < stages.length - 1 && <i className="service-plan-arrow" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
      <div className="service-plan-note-shadow" aria-hidden="true" />
    </div>
  );
}

function AiDevelopmentArt() {
  return (
    <div className="ai-development-art">
      <Image
        src="/ai-development-v2.png"
        alt="AI를 활용한 스크립트 작성과 Android 프로젝트 개발 과정을 표현한 이미지"
        width={1024}
        height={1536}
        sizes="(max-width: 540px) 76vw, 270px"
      />
    </div>
  );
}

export function Exhibit() {
  const [i, set] = useState(0);
  const [playing, setPlaying] = useState(true);
  const captions = [
    "Sleep Manager · Smartphone",
    "AI News · Smartphone",
    "BioBats Remote · Tablet",
    "AI-Assisted Programming · CodeX / Gemini / Claude",
    "Service Design · Planning",
  ];
  const slideCount = captions.length;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => set((current) => (current + 1) % slideCount), 5000);
    return () => window.clearTimeout(timer);
  }, [i, playing, slideCount]);

  function moveSlide(direction: number) {
    set((current) => (current + direction + slideCount) % slideCount);
  }
  return (
    <figure className="exhibit">
      <div className="drawing">
        <b className="figureid">
          FIG. 0{i + 1} <span>/ DEVICE VIEW</span>
        </b>
        <div className="orbit o1" />
        <div className="orbit o2" />
        <div className="callout c1">DISPLAY</div>
        <div className="callout c2">NATIVE OS</div>
        <div className="phoneposition" key={i}>
          {i === 2 ? (
            <div className="exhibit-tablet">
              <Image
                src={controllerScreens[0].src}
                alt={controllerScreens[0].alt}
                width={controllerScreens[0].width}
                height={controllerScreens[0].height}
                sizes="(max-width: 540px) 76vw, 400px"
              />
            </div>
          ) : i === 3 ? (
            <AiDevelopmentArt />
          ) : i === 4 ? (
            <ServicePlanningChart />
          ) : (
            <Phone slide={i} />
          )}
        </div>
        <span className="axis">X ─── Y</span>
      </div>
      <figcaption>
        <span aria-live={playing ? "off" : "polite"}>
          <i /> {captions[i]}
        </span>
        <div>
          <button type="button" aria-label="이전 화면" onClick={() => moveSlide(-1)}>
            <ChevronLeft size={16} />
          </button>
          <small>0{i + 1} / 0{slideCount}</small>
          <button type="button" aria-label="다음 화면" onClick={() => moveSlide(1)}>
            <ChevronRight size={16} />
          </button>
          <button type="button" aria-label={playing ? "자동 전환 일시 정지" : "자동 전환 재생"} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

export function MoviePlayerGifs() {
  const clips = [
    {
      src: "/movie-player/movie-list.gif",
      title: "영상 목록 화면",
      alt: "Movie Player 영상 목록에서 Big Buck Bunny를 선택하는 GIF",
      description: "포스터와 제목이 있는 영상 목록에서 재생할 항목 선택",
    },
    {
      src: "/movie-player/movie-player.gif",
      title: "영상 재생 화면",
      alt: "Movie Player에서 영상이 재생되는 GIF",
      description: "재생 화면과 영상 컨트롤 확인",
    },
  ];

  return (
    <section className="movie-gifs" aria-labelledby="movie-gifs-title">
      <div className="kicker"><i /> APPLICATION SHOWCASE</div>
      <div className="movie-gifs-heading">
        <h2 id="movie-gifs-title">목록에서 재생까지<span>.</span></h2>
        <small>Movie Player App · 실제 프로젝트 GIF</small>
      </div>
      <div className="movie-gifs-grid">
        {clips.map((clip) => (
          <figure key={clip.src}>
            <div className="movie-gif-frame">
              <Image src={clip.src} alt={clip.alt} width={320} height={568} unoptimized />
            </div>
            <figcaption>
              <strong>{clip.title}</strong>
              <span>{clip.description}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const projectArt = {
  "sleep-manager": { icon: Moon, category: "ANALYSIS" },
  "ai-news": { icon: Layers, category: "PROCESS" },
  weather: { icon: Radio, category: "OBSERVATION" },
  "bluetooth-controller": { icon: Code2, category: "CONTROL" },
};

export function Art({ i }: { i: number }) {
  const project = projects[i];
  const { icon: Icon, category } = projectArt[project.slug];
  return (
    <div className={"art art-" + project.slug}>
      <small>
        FIG. 0{i + 1} / {category}
      </small>
      {project.aiAssisted && (
        <span className="ai-badge" title="개발 과정에 AI 활용">
          <Sparkles size={13} aria-hidden="true" /> AI 활용
        </span>
      )}
      <div className="artshape">
        {project.slug === "ai-news" ? (
          <Image
            className="news-cover"
            src={newsCaptures[2].src}
            alt={newsCaptures[2].alt}
            width={880}
            height={1907}
            sizes="220px"
          />
        ) : project.slug === "weather" ? (
          <Image className="weather-cover" src="/weather/cover.webp" alt="에어시그널 날씨 앱 소개 이미지와 주간·야간 화면" width={1024} height={500} sizes="(max-width: 740px) 92vw, (max-width: 1400px) 46vw, 630px" />
        ) : project.slug === "bluetooth-controller" ? (
          <Image className="weather-cover" src="/controller/pump.webp" alt="BioBats Remote 장치의 펌프 제어 화면" width={1024} height={600} sizes="(max-width: 740px) 92vw, (max-width: 1400px) 46vw, 630px" />
        ) : project.slug === "sleep-manager" ? (
          <Image
            className="sleep-cover"
            src={sleepCover.src}
            alt={sleepCover.alt}
            width={sleepCover.width}
            height={sleepCover.height}
            sizes="140px"
          />
        ) : null}
      </div>
      <Icon className="corner" size={16} />
    </div>
  );
}
export function Diagram() {
  const [i, set] = useState(0);
  return (
    <div className="diagram">
      <svg
        className="route-map"
        viewBox="0 0 470 112"
        role="img"
        aria-label="목록 경로는 Jsoup에서 메모리를 거쳐 탭으로, 요약 경로는 본문에서 Gemini를 거쳐 Room으로 연결"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M72 30H400m-7-4 7 4-7 4M72 86H400m-7-4 7 4-7 4" />
        </g>
        {[
          ["Jsoup", "NewsMemory", "탭 목록"],
          ["기사 본문", "Gemini", "Room"],
        ].map((row, r) =>
          row.map((label, c) => (
            <g
              key={label}
              transform={
                "translate(" + (8 + c * 165) + " " + (10 + r * 55) + ")"
              }
            >
              <rect
                width="120"
                height="38"
                rx="5"
                className={label === stages[i][1] ? "selected" : ""}
              />
              <text x="60" y="24" textAnchor="middle">
                {label}
              </text>
            </g>
          )),
        )}
      </svg>
      <div className="nodes">
        {stages.map((s, j) => (
          <button key={s[0]} aria-pressed={i === j} onClick={() => set(j)}>
            <small>{s[0]}</small>
            {s[1]}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3>{stages[i][1]}</h3>
        <p>{stages[i][2]}</p>
        <a href={source + stages[i][3]}>
          {stages[i][3]} <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
export function Skills() {
  const skills = [
    "Kotlin",
    "Jetpack Compose",
    "BLE",
    "Bluetooth Classic",
    "MQTT",
    "YAMNet",
    "AudioRecord",
  ];
  const skillDescriptions: Record<string, string> = {
    "Bluetooth Classic": "RFCOMM 소켓으로 ESP32 장비와 연결하고 상태 수신·제어 명령 송신 처리",
    MQTT: "장비 메시지의 발행·구독 규격을 설계하고 앱과 펌웨어 사이의 상태 동기화 처리",
    YAMNet: "기기에 내장한 공개 모델로 코골이 의심 구간과 음성 감지 구간 분류",
    AudioRecord: "마이크 입력을 100ms 단위로 읽어 실시간 음량 그래프와 소리 감지에 활용",
  };
  const [tag, set] = useState(skills[0]);
  return (
    <div>
      <div className="chips">
        {skills.map((s) => (
          <button aria-pressed={s === tag} key={s} onClick={() => set(s)}>
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {projects
          .filter((p) => p.tags.includes(tag))
          .map((p) => (
            <p key={p.slug}>
              <a href={p.url}>{p.name} ↗</a> — {skillDescriptions[tag] ?? p.summary}
            </p>
          ))}
      </div>
    </div>
  );
}

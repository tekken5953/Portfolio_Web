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
  Copy,
} from "lucide-react";
import { Droid, Terrain } from "./device";
import { controllerScreens } from "./controller-data";
import { sleepCaptures, sleepStatisticsCaptures } from "./sleep-manager-data";
import { skillCases } from "./competency-data";
import { CaptureLink } from "./capture-viewer";
import type { movieCaptures } from "./archive-data";
import { github, projects, source, stages, newsCaptures, sleepCover, techBlog, heroSlides } from "./data";
const nav = ["Projects", "Experience", "Skills", "Archive", "About", "Contact"];
function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, toggle] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sections = nav.map(label => document.getElementById(label.toLowerCase()));
    const update = () => {
      setScrolled(window.scrollY > 60);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const boundary = Math.max(110, window.innerHeight * 0.3);
      const current = sections.findLast(section => section && section.getBoundingClientRect().top <= boundary);
      setActive(atBottom ? "contact" : current?.id ?? (pathname.startsWith("/projects/") ? "projects" : ""));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);
  return (
    <header className={scrolled ? "scrolled" : ""}>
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
              aria-current={active === n.toLowerCase() ? "location" : undefined}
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
    <ThemeProvider attribute="data-theme" defaultTheme="dark">
      <Header />
    </ThemeProvider>
  );
}
export function Footer() {
  const pathname = usePathname();
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    if (!copyStatus) return;
    const timer = window.setTimeout(() => setCopyStatus(""), 3500);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Contact<span>.</span>
        </h2>
        <div className="contact-links" aria-label="연락처">
          <div className="email-contact">
            <a href="mailto:dlwodud5953@gmail.com">
              <small>Email</small>
              <span>dlwodud5953@gmail.com</span>
            </a>
            <button type="button" aria-label="이메일 주소 복사" onClick={async () => {
              try {
                await navigator.clipboard.writeText("dlwodud5953@gmail.com");
                setCopyStatus("이메일 주소 복사 완료");
              } catch {
                setCopyStatus("복사 실패 · 이메일 주소 직접 선택");
              }
            }}><Copy size={16} aria-hidden="true" /> 복사</button>
            <span className="copy-status" role="status">{copyStatus}</span>
          </div>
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
export function ServicePlanningChart() {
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

export function AiDevelopmentArt() {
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
  const slideCount = heroSlides.length;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      if (preference.matches) setPlaying(false);
    };
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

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
          ) : (
            <Phone slide={i} />
          )}
        </div>
        <span className="axis">X ─── Y</span>
      </div>
      <figcaption>
        <div className="exhibit-project" aria-live={playing ? "off" : "polite"}>
          <Link href={heroSlides[i].url} onFocus={() => setPlaying(false)}>
            {heroSlides[i].title} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <span>{heroSlides[i].description}</span>
        </div>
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

export function MoviePlayerGifs({ captures }: { captures: typeof movieCaptures }) {
  return (
    <section className="movie-gifs" aria-labelledby="movie-gifs-title">
      <div className="kicker"><i /> APPLICATION SHOWCASE</div>
      <div className="movie-gifs-heading">
        <h2 id="movie-gifs-title">목록에서 재생까지<span>.</span></h2>
        <small>Movie Player App · 실제 프로젝트 GIF</small>
      </div>
      <div className="movie-gifs-grid">
        {captures.map((clip, index) => "description" in clip && (
          <figure key={clip.src}>
            <div className="movie-gif-frame">
              <CaptureLink captures={captures} index={index}>
                <Image src={clip.src} alt={clip.alt} width={320} height={568} unoptimized />
              </CaptureLink>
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
  "ai-news": { icon: Layers, category: "ARTICLE SUMMARY" },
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
            sizes="(max-width: 740px) 74vw, (max-width: 1400px) 34vw, 450px"
          />
        ) : project.slug === "weather" ? (
          <>
            <Image className="weather-cover" src="/weather/cover.webp" alt="에어시그널 날씨 앱 주간·야간 화면" width={1024} height={500} sizes="(max-width: 740px) 92vw, (max-width: 1400px) 46vw, 630px" />
            <div className="weather-widgets">
              <Image src="/weather/widget-compact.webp" alt="기온과 미세먼지 위젯" width={269} height={268} sizes="100px" />
              <Image src="/weather/widget-wide.webp" alt="시간별 예보와 습도, 미세먼지 위젯" width={531} height={270} sizes="200px" />
            </div>
          </>
        ) : project.slug === "bluetooth-controller" ? (
          <Image src={controllerScreens[0].src} alt={controllerScreens[0].alt} width={controllerScreens[0].width} height={controllerScreens[0].height} sizes="(max-width: 740px) 92vw, (max-width: 1400px) 53vw, 720px" />
        ) : project.slug === "sleep-manager" ? (
          [sleepCaptures[2], sleepCover, sleepStatisticsCaptures[0]].map((shot) => (
            <Image
              key={shot.src}
              className="sleep-cover"
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 740px) 27vw, 175px"
            />
          ))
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
  const [tag, set] = useState(skillCases[0].skill);
  const selected = skillCases.find(item => item.skill === tag)!;
  return (
    <div>
      <div className="chips">
        {skillCases.map(({ skill: s }) => (
          <button aria-pressed={s === tag} key={s} onClick={() => set(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="skill-cases" aria-live="polite">
        {selected.examples.map(example => (
          <Link className="skill-case" key={example.href} href={example.href}>
            <span><strong>{example.project}</strong><span>{example.text}</span></span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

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
  Wifi,
  Layers,
  Radio,
  Code2,
  BatteryFull,
} from "lucide-react";
import { Droid, Terrain } from "./device";
import { github, projects, source, stages, newsCaptures } from "./data";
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
          <a href={github} aria-label="GitHub">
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
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Contact<span>.</span>
        </h2>
        <div className="footrow">
          <span>이재영 · Android Developer</span>
          <a href={github}>GitHub ↗</a>
          <a href="https://tekken5953.tistory.com/">기술 블로그 ↗</a>
          <a href="#top" aria-label="맨 위로">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
export function Phone({ slide = 0 }: { slide?: number }) {
  return (
    <div className="phone">
      <div className="screen">
        <div className="camera" />
        {slide !== 2 ? (
          <Image
            sizes="158px"
            width={slide === 0 ? 880 : 240}
            height={slide === 0 ? 1907 : 520}
            className="actual"
            src={slide === 0 ? newsCaptures[1].src : "/movie.webp"}
            alt={
              slide === 0
                ? newsCaptures[1].alt
                : "Movie Player 앱의 실제 영상 선택 화면"
            }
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
export function Exhibit() {
  const [i, set] = useState(0);
  const captions = [
    "AI News · 실제 기사 목록",
    "Movie Player · 실제 앱 화면",
    "Android Native · 디바이스 도식",
  ];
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
        <div className="phoneposition">
          <Phone slide={i} />
        </div>
        <span className="axis">X ─── Y</span>
      </div>
      <figcaption>
        <span aria-live="polite">
          <i /> {captions[i]}
        </span>
        <div>
          <button aria-label="이전 화면" onClick={() => set((i + 2) % 3)}>
            <ChevronLeft size={16} />
          </button>
          <small>0{i + 1} / 03</small>
          <button aria-label="다음 화면" onClick={() => set((i + 1) % 3)}>
            <ChevronRight size={16} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
export function Art({ i }: { i: number }) {
  const Icon = [Layers, Radio, Code2][i];
  return (
    <div className={"art art" + i}>
      <small>
        FIG. 0{i + 1} / {["PROCESS", "OBSERVATION", "CONTROL"][i]}
      </small>
      <div className="artshape">
        {i === 0 ? (
          <Image
            className="news-cover"
            src={newsCaptures[2].src}
            alt={newsCaptures[2].alt}
            width={880}
            height={1907}
            sizes="220px"
          />
        ) : i === 1 ? (
          <Image className="weather-cover" src="/weather/cover.webp" alt="에어시그널 날씨 앱 소개 이미지와 주간·야간 화면" width={1024} height={500} sizes="(max-width: 740px) 92vw, 420px" />
        ) : (
          <div className="wave">
            {Array.from({ length: 24 }, (_, j) => (
              <i
                key={j}
                style={{ height: 15 + Math.abs(Math.sin(j * 0.43)) * 68 }}
              />
            ))}
          </div>
        )}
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
        aria-label="목록 경로는 Jsoup에서 메모리를 거쳐 탭으로, 요약 경로는 본문에서 Gemini를 거쳐 Room으로 이어집니다."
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
  ];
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
              <a href={p.url}>{p.name} ↗</a> — {p.summary}
            </p>
          ))}
      </div>
    </div>
  );
}

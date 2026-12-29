import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  BookOpen,
  Layers,
  Code2,
  Radio,
  Braces,
  Workflow,
  Smartphone,
} from "lucide-react";
import { archive, github, projects, techBlog } from "../data";
import { Art, Exhibit, Skills } from "../components";
export default function Home() {
  return (
    <main id="top">
      <section className="hero wrap">
        <div className="intro">
          <div className="kicker">
            <i /> ANDROID ENGINEER PORTFOLIO
          </div>
          <h1>
            Android
            <br />
            <em>
              Developer<span>.</span>
            </em>
          </h1>
          <h2>모바일과 디바이스를 연결하는 Android 개발자 이재영</h2>
          <p>
            Kotlin 기반의 네이티브 앱부터 Bluetooth, MQTT를 활용한
            <br className="wide" /> IoT 장비 연동까지, 일상과 기술을 연결하는
            서비스 개발
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              프로젝트 보기 <ArrowDown size={15} />
            </a>
            <a className="secondary" href={techBlog} target="_blank" rel="noopener noreferrer">
              <BookOpen size={16} aria-hidden="true" /> 기술 블로그 <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a className="secondary" href={github} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <Exhibit />
      </section>
      <div className="techband">
        <div className="wrap">
          {[
            [Smartphone, "Android SDK"],
            [Code2, "Kotlin"],
            [Layers, "Jetpack Compose"],
            [Radio, "Bluetooth / BLE"],
            [Workflow, "MQTT"],
            [Braces, "REST API"],
          ].map(([Icon, label]) => {
            const I = Icon as typeof Code2;
            return (
              <span key={String(label)}>
                <I size={17} />
                {String(label)}
              </span>
            );
          })}
        </div>
      </div>
      <section id="projects" className="wrap section">
        <div className="kicker">
          <i /> SELECTED WORK
        </div>
        <div className="heading">
          <h2>
            대표 프로젝트<span>.</span>
          </h2>
          <a href="#archive">
            전체 프로젝트 <ArrowDownRight size={16} />
          </a>
        </div>
        <div className="features">
          {projects.map((p, i) => (
            <a href={p.url} className="feature" key={p.slug}>
              <Art i={i} />
              <small>
                {p.year}　/　{p.status ?? p.role}
              </small>
              <h3>
                {p.name} <ArrowUpRight size={19} />
              </h3>
              <p>{p.summary}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
      <section id="archive" className="wrap section">
        <div className="kicker">
          <i /> PROJECT ARCHIVE
        </div>
        <h2>
          프로젝트 기록<span>.</span>
        </h2>
        {archive.map(([y, n, d, r]) => (
            <a className="archive" key={r} href={`/projects/${r}`}>
            <small>{y}</small>
            <strong>{n}</strong>
            <span>{d}</span>
            <ArrowUpRight size={18} />
          </a>
        ))}
      </section>
      <section id="about" className="wrap split">
        <h2>
          About<span>.</span>
        </h2>
        <div>
          <h3>매체를 고르는 앱에서, 기사를 요약하는 앱까지</h3>
          <p>
            2016년 Newsto에서는 WebView로 즐겨찾는 매체 열람. 이후 날씨 앱과
            장비 컨트롤러 개발로 센서 데이터와 기기 제어까지 경험 확장.
            2026년 AI 뉴스에서는 기사 단위 수집과 선택한 본문 요약
          </p>
          <small>대전대학교 컴퓨터공학부 · 2014.02 — 2021.02</small>
        </div>
      </section>
      <section id="experience" className="wrap split">
        <h2>
          Experience<span>.</span>
        </h2>
        <div>
          <small>2022.06 — 2024.12</small>
          <h3>에어시그널</h3>
          <p>
            날씨 앱 기획과 Android 개발·배포, ESP32 장비와 Android 앱 사이의 Bluetooth 연동
            <br />MQTT 발행·구독 통신 개발과 규격 문서 작성, 기존 펌웨어 개선
          </p>
          <small>2020.06 — 2020.08</small>
          <h3>필리스 · 인턴</h3>
          <p>
            모바일 앱 프로토타입 개발, 베타 테스트와 CS 구축, 기존 앱 디자인
            수정 참여
          </p>
        </div>
      </section>
      <section id="skills" className="wrap split">
        <h2>
          Skills<span>.</span>
        </h2>
        <Skills />
      </section>
    </main>
  );
}

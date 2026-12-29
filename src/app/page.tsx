import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  BookOpen,
} from "lucide-react";
import { archive, github, projects, techBlog } from "../data";
import { Art, Exhibit, Skills } from "../components";
import { Experience } from "../experience";
import { Competencies } from "../competencies";
import { Journey } from "../journey";
import Image from "next/image";
import { archiveProjects } from "../archive-data";
export default function Home() {
  return (
    <main id="top">
      <section className="hero wrap">
        <div className="intro">
          <div className="kicker">
            <i /> ANDROID DEVELOPER
          </div>
          <h1>
            <span>모바일과 디바이스를</span>{" "}
            <span>연결하는 Android 개발자</span>{" "}
            <em>이재영</em>
          </h1>
          <p>
            Kotlin 기반 Android 앱 개발부터 Bluetooth·MQTT를 활용한 IoT 장비
            연동까지, 일상과 기술을 연결하는 서비스 개발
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
      <Competencies />
      <section id="projects" className="wrap section">
        <div className="kicker">
          <i /> SELECTED WORK
        </div>
        <div className="heading">
          <h2>
            대표 프로젝트<span>.</span>
          </h2>
          <a href="#archive">
            프로젝트 기록 보기 <ArrowDownRight size={16} />
          </a>
        </div>
        <div className="features">
          {projects.map((p, i) => (
            <a
              href={p.url}
              className={`feature feature-${p.slug}`}
              key={p.slug}
              aria-label={`${p.name} 상세 보기`}
            >
              <Art i={i} />
              <div className="feature-copy">
                <small>{p.year}　/　{p.role}</small>
                <h3>{p.name}</h3>
                <p>{p.featuredSummary ?? p.summary}</p>
                {p.status && <small className="feature-status">{p.status}</small>}
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <span className="feature-link">
                  상세 보기 <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
      <Experience />
      <section id="skills" className="wrap split">
        <h2>
          Skills<span>.</span>
        </h2>
        <Skills />
      </section>
      <section id="archive" className="wrap section">
        <div className="kicker">
          <i /> PROJECT ARCHIVE
        </div>
        <h2>
          프로젝트 기록<span>.</span>
        </h2>
        {[...archive].sort((a, b) => Number(b[0]) - Number(a[0])).map(([y, n, d, r]) => {
          const project = archiveProjects.find(item => item.slug === r);
          const shot = project?.image ?? project?.screenshots?.[0];
          return (
            <a className="archive" key={r} href={`/projects/${r}`}>
            <small>{y}</small>
            {shot && <Image className="archive-thumb" src={shot.src} alt="" width={shot.width} height={shot.height} sizes="88px" />}
            <strong>{n}</strong>
            <span>{d}</span>
            <ArrowUpRight size={18} />
          </a>
        )})}
      </section>
      <Journey />
    </main>
  );
}

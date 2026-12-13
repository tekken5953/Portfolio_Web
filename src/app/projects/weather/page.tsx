import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../../../data";
import { weatherCaptures, weatherExamples, weatherStory } from "../../../weather-data";
import { CaptureGallery } from "../../../capture-gallery";

const project = projects[1];
export const metadata = { title: project.name + " · 개발 기록", description: project.summary };

export default function Weather() {
  return (
    <main id="top" className="wrap case">
      <Link className="back" href="/#projects"><ArrowLeft size={16} /> 대표 프로젝트</Link>
      <div className="casehero">
        <div>
          <div className="kicker"><i /> ANDROID CASE STUDY / 02</div>
          <h1>{project.en}<span>.</span></h1>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <small>{project.year}　/　{project.role}</small>
          <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <CaptureGallery captures={weatherCaptures} project="weather" />
      </div>
      <div className="casebody">
        <aside aria-label="날씨 프로젝트 목차">
          <a href="#overview">프로젝트 요약</a>
          <a href="#widget">홈 화면 위젯</a>
          <a href="#release">출시와 광고 운영</a>
          <a href="#implementation">구현 노트</a>
          <a href="#code">위치와 실외 대기질 코드 예시</a>
          <a href={weatherStory.source}>Notion 프로젝트 ↗</a>
        </aside>
        <article>
          <section id="overview">
            <div className="kicker">OVERVIEW</div>
            <h2>집 밖의 예보와 집 안의 공기질</h2>
            <p>{weatherStory.overview}</p>
          </section>
          <section id="widget">
            <div className="kicker">ANDROID WIDGET</div>
            <h2>{weatherStory.widget.title}</h2>
            <div className="weather-widget">
              <div>
                <Image src="/weather/widget-compact.webp" width={269} height={268} sizes="180px" alt="작은 위젯에 표시된 금토동의 기온 5도와 비 아이콘, 미세먼지 좋음" />
                <h3>작은 위젯</h3>
                <p>{weatherStory.widget.compact}</p>
              </div>
              <div>
                <Image src="/weather/widget-wide.webp" width={531} height={270} sizes="(max-width: 600px) 90vw, 354px" alt="넓은 위젯에 표시된 12시부터 14시까지의 비 예보와 기온, 습도 및 미세먼지·초미세먼지 등급" />
                <h3>넓은 위젯</h3>
                <p>{weatherStory.widget.wide}</p>
              </div>
            </div>
          </section>
          <section id="release">
            <div className="kicker">RELEASE &amp; MONETIZATION</div>
            <h2>Google Play 출시와 AdMob 광고 운영</h2>
            <h3>4인 팀에서 맡은 역할</h3>
            <p>{weatherStory.team}</p>
            <h3>스토어 등록부터 출시 버전 관리까지</h3>
            <p>{weatherStory.release}</p>
            <h3>네이티브 광고와 배너 광고 게재</h3>
            <p>{weatherStory.advertising}</p>
          </section>
          <section id="implementation">
            <div className="kicker">IMPLEMENTATION NOTES</div>
            <h2>위치 기반 예보에서 실내 센서 모니터링까지</h2>
            {weatherStory.notes.map(([title, body]) => <div className="note" key={title}><h3>{title}</h3><p>{body}</p></div>)}
          </section>
          <section id="code">
            <div className="kicker">KOTLIN</div>
            <h2>어느 지역의 공기인지, 무엇을 측정했는지</h2>
            <p>실제 화면을 바탕으로 재구성한 Kotlin 예시 · 앱 원본 코드 발췌 아님</p>
            {weatherExamples.map(({ title, shot, description, code }) => (
              <div className="note" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="excerpt"><pre tabIndex={0} aria-label={title}><code>{code}</code></pre></div>
                <a href={shot.src}>{shot.title} 실제 화면 보기 <ArrowUpRight size={14} /></a>
              </div>
            ))}
          </section>
          <a className="back" href={projects[2].url}>다음 프로젝트 · {projects[2].name}<ArrowUpRight size={16} /></a>
        </article>
      </div>
    </main>
  );
}

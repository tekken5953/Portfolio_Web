import { ProjectReader } from "../../../project-reader";
import { ProjectFacts, NextProject, Implementation } from "../../../project-detail";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getFeaturedProject } from "../../../data";
import { weatherCaptures, weatherExamples, weatherStory, weatherWidgets } from "../../../weather-data";
import { CaptureLink } from "../../../capture-viewer";
import { CaptureGallery } from "../../../capture-gallery";

const { project, number } = getFeaturedProject("weather");
export const metadata = { title: project.name + " · 개발 기록", description: project.summary };

export default function Weather() {
  return (
    <main id="top" className="wrap case">
      <Link className="back" href="/#projects"><ArrowLeft size={16} /> 대표 프로젝트</Link>
      <div className="casehero">
        <div>
          <div className="kicker"><i /> ANDROID CASE STUDY / {number}</div>
          <h1>{project.en}<span>.</span></h1>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <ProjectFacts project={project} />
          <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <CaptureGallery captures={weatherCaptures} project="weather" />
      </div>
      <div className="casebody">
        <ProjectReader
          sections={[
            ["overview", "프로젝트 요약"],
            ["widget", "홈 화면 위젯"],
            ["release", "출시와 광고 운영"],
            ["implementation", "구현 노트"],
            ["code", "위치와 실외 대기질 동작 흐름"],
          ]}
          source={weatherStory.source}
          label="Notion 프로젝트"
        />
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
              {weatherWidgets.map((widget, index) => (
                <div key={widget.src}>
                  <CaptureLink captures={weatherWidgets} index={index}>
                    <Image src={widget.src} width={widget.width} height={widget.height} alt={widget.alt}
                      sizes={index === 0 ? "180px" : "(max-width: 600px) 90vw, 354px"} />
                  </CaptureLink>
                  <h3>{widget.title}</h3>
                  <p>{index === 0 ? weatherStory.widget.compact : weatherStory.widget.wide}</p>
                </div>
              ))}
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
            {weatherStory.notes.map(([title, body]) => (
              <div className="note" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
            <a className="back" href={weatherStory.source}>날씨 앱 프로젝트 설명 <ArrowUpRight size={14} /></a>
          </section>
          <section id="code">
            <div className="kicker">IMPLEMENTATION FLOW</div>
            <h2>어느 지역의 공기인지, 무엇을 측정했는지</h2>
            <p>실제 화면과 공개된 프로젝트 설명을 바탕으로 정리한 동작 흐름 · 앱 원본 코드 발췌 아님</p>
            {weatherExamples.map(({ title, shot, description, purpose, flow }) => (
              <div className="note" key={title}>
                <h3>{title}</h3>
                <Implementation purpose={purpose} body={description} flow={flow} />
                <CaptureLink captures={weatherCaptures} index={weatherCaptures.indexOf(shot)} inline>
                  {shot.title} 실제 화면 보기 <ArrowUpRight size={14} />
                </CaptureLink>
              </div>
            ))}
          </section>
          <NextProject slug={project.slug} />
        </article>
      </div>
    </main>
  );
}

import { ProjectReader } from "../../../project-reader";
import { ProjectFacts, NextProject, Implementation } from "../../../project-detail";
import { CodeExcerpt } from "../../../code-excerpt";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getFeaturedProject } from "../../../data";
import { controllerExcerpts, controllerFlow, controllerScreens, controllerStory } from "../../../controller-data";
import { CaptureGallery } from "../../../capture-gallery";

const { project, number } = getFeaturedProject("bluetooth-controller");
export const metadata = { title: project.name + " · 개발 기록", description: project.summary };

export default function BluetoothController() {
  return (
    <main id="top" className="wrap case">
      <Link className="back" href="/#projects"><ArrowLeft size={16} /> 대표 프로젝트</Link>
      <div className="casehero">
        <div>
          <div className="kicker"><i /> ANDROID CASE STUDY / {number}</div>
          <h1>{project.en}</h1>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <ProjectFacts project={project} />
          <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <CaptureGallery captures={controllerScreens} project="controller" />
      </div>
      <div className="casebody">
        <ProjectReader
          sections={[
            ["role", "팀 구성과 담당 업무"],
            ["contract", "통신 프로토콜 설계"],
            ["communication", "ESP32 연동과 개발 가이드"],
            ["guide", "블루투스 프로토콜 구현"],
          ]}
          source={controllerStory.source}
          label="Notion 프로젝트"
        />
        <article>
          <section id="role">
            <div className="kicker">CONTRIBUTION</div>
            <h2>진단 장치의 Android 컨트롤러 개발</h2>
            <p>{controllerStory.team}</p>
          </section>
          <section id="contract">
            <div className="kicker">PROTOCOL DESIGN</div>
            <h2>장치 메시지의 구조와 MQTT 통신 규격 설계</h2>
            <h3>Bluetooth · 바이트 식별자와 상태 모델</h3>
            <p>{controllerStory.model}</p>
            <h3>MQTT · 발행자와 구독자 사이의 약속</h3>
            <p>{controllerStory.contract}</p>
          </section>
          <section id="communication">
            <div className="kicker">DEVICE COMMUNICATION</div>
            <h2>ESP32 연동에서 Android 화면까지</h2>
            <figure className="controller-flow">
              <figcaption>Bluetooth Classic 송수신 흐름</figcaption>
              {controllerFlow.map(({ label, steps }) => (
                <div key={label}><strong>{label}</strong><ol>{steps.map(step => <li key={step}>{step}</li>)}</ol></div>
              ))}
            </figure>
            {controllerStory.notes.map(([title, body]) => (
              <div className="note" key={title}><h3>{title}</h3><p>{body}</p></div>
            ))}
            <a className="back" href={controllerStory.source}>컨트롤러 프로젝트 설명 <ArrowUpRight size={14} /></a>
          </section>
          <section id="guide">
            <div className="kicker">KOTLIN / BLUETOOTH CLASSIC</div>
            <h2>블루투스 프로토콜 구현</h2>
            {controllerExcerpts.map(example => (
              <div className="note" key={example.title}>
                <h3>{example.title}</h3>
                <Implementation {...example} />
                <CodeExcerpt file="biobat.md · Kotlin" lang="kotlin" code={example.code} />
                <a href={example.source}>GitHub 가이드 원문 <ArrowUpRight size={14} /></a>
              </div>
            ))}
          </section>
          <Link className="back" href="/#archive">다른 프로젝트 보기 <ArrowUpRight size={16} /></Link>
          <NextProject slug={project.slug} />
        </article>
      </div>
    </main>
  );
}

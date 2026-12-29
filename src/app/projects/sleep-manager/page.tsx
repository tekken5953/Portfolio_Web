import { ProjectReader } from "../../../project-reader";
import { ProjectFacts, NextProject } from "../../../project-detail";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CaptureGallery } from "../../../capture-gallery";
import { github, getFeaturedProject } from "../../../data";
import {
  clipLimits,
  sleepCaptures,
  sleepNotes,
  sleepOverview,
  sleepValidation,
} from "../../../sleep-manager-data";
import { AudioFlow } from "./audio-flow";

const { project, number } = getFeaturedProject("sleep-manager");

export const metadata = {
  title: project.name + " · 개발 기록",
  description: project.summary + " · 환경별 소음 감지 기준과 온디바이스 소리 분류, 녹음 통계 구현 기록",
};

function SummaryRows({ rows }: { rows: string[][] }) {
  return (
    <dl className="sleep-rows">
      {rows.map(([label, body]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function SleepManager() {
  return (
    <main id="top" className="wrap case sleep-case">
      <Link className="back" href="/#projects">
        <ArrowLeft size={16} /> 대표 프로젝트
      </Link>
      <div className="casehero">
        <div>
          <div className="kicker"><i /> ANDROID CASE STUDY / {number}</div>
          <h1>{project.en}<span>.</span></h1>
          <h2>잠든 사이의 소리를 기록하고, 아침에 확인하는 수면 매니저</h2>
          <p>
            취침 환경에 맞춰 소리 감지 기준을 설정하고 화면이 꺼진 동안에도 기기에서 코골이 의심 구간과 음성 감지 구간 분류
          </p>
          <ProjectFacts project={project} />
          <div className="tags">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <CaptureGallery captures={sleepCaptures} project={project.slug} />
      </div>
      <div className="casebody">
        <ProjectReader
          sections={[
            ["overview", "프로젝트 개요"],
            ["architecture", "오디오 분석 흐름"],
            ["implementation", "핵심 구현과 문제 해결"],
            ["privacy", "녹음 및 데이터 관리"],
            ["validation", "검증과 한계"],
          ]}
          source={github + "/DreamManagerAndroid"}
          label="GitHub"
        />
        <article>
          <section id="overview">
            <div className="kicker">01 / OVERVIEW</div>
            <h2>취침 환경 측정부터 아침의 기록 확인까지</h2>
            <SummaryRows rows={sleepOverview} />
          </section>
          <section id="architecture">
            <div className="kicker">02 / ARCHITECTURE</div>
            <h2>마이크 입력에서 녹음 통계까지</h2>
            <p>단계를 선택해 처리 방식과 관련 Kotlin 파일 확인</p>
            <AudioFlow />
          </section>
          <section id="implementation">
            <div className="kicker">03 / IMPLEMENTATION NOTES</div>
            <h2>소리 감지와 장시간 녹음의 네 가지 과제</h2>
            {sleepNotes.map(({ title, problem, method, effect, files }) => (
              <div className="sleep-note" key={title}>
                <h3>{title}</h3>
                <p>{problem}</p>
                <details>
                  <summary>구현 방식과 관련 파일</summary>
                  <ol>{method.map((step) => <li key={step}>{step}</li>)}</ol>
                  <ul className="sleep-files" aria-label="관련 Kotlin 파일">
                    {files.map((file) => <li key={file}>{file}</li>)}
                  </ul>
                  <a className="evidence" href={github + "/DreamManagerAndroid"}>프로젝트 저장소 <ArrowUpRight size={14} /></a>
                </details>
                <p><strong>적용 효과</strong> {effect}</p>
              </div>
            ))}
          </section>
          <section id="privacy">
            <div className="kicker">04 / RECORDING &amp; PRIVACY</div>
            <h2>동의한 경우에만 감지 구간 저장</h2>
            <p>
              전체 녹음 파일을 남기지 않고 분석에 사용한 PCM은 처리 후 폐기
              <br />클립 저장을 꺼도 감지 기록과 통계 조회 가능
            </p>
            <dl className="clip-limits">
              {clipLimits.map(([value, label]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <p>
              저장 동의 시 선별한 구간만 MediaCodec으로 AAC 인코딩 후 백업 제외 내부 저장소에 보관
              <br />기록 상세에서 유형별 클립 재생과 개별 삭제 지원
            </p>
          </section>
          <section id="validation">
            <div className="kicker">05 / VALIDATION</div>
            <h2>검증 범위와 감지 결과의 한계</h2>
            <SummaryRows rows={sleepValidation} />
            <p>
              주변 소음과 마이크 위치에 따라 달라지는 감지 결과
              <br />잠꼬대 의심은 음성 감지에 근거한 표시로, 수면 상태 판단과 의료 진단은 분석 범위에서 제외
            </p>
          </section>
          <NextProject slug={project.slug} />
        </article>
      </div>
    </main>
  );
}

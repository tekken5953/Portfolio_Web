import { ProjectReader } from "../../../project-reader";
import { ProjectFacts, NextProject } from "../../../project-detail";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CaptureGallery } from "../../../capture-gallery";
import { CaptureLink } from "../../../capture-viewer";
import { github, getFeaturedProject } from "../../../data";
import {
  clipLimits,
  heatmapRows,
  periodRows,
  reportRows,
  sleepCaptures,
  sleepNotes,
  sleepOverview,
  sleepReportCaptures,
  sleepStatisticsCaptures,
  sleepValidation,
} from "../../../sleep-manager-data";
import { AudioFlow } from "./audio-flow";

const { project, number } = getFeaturedProject("sleep-manager");

export const metadata = {
  title: project.name + " · 개발 기록",
  description: project.summary + " · 환경 보정, 녹음 클립 관리, Compose 통계 시각화 및 통계 이미지 공유 설계",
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

function CaptureComparison({
  captures,
  className = "",
}: {
  captures: typeof sleepStatisticsCaptures | typeof sleepReportCaptures;
  className?: string;
}) {
  return (
    <div className={`sleep-comparison ${className}`}>
      {captures.map((shot, index) => (
        <figure key={shot.src}>
          <CaptureLink captures={captures} index={index}>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 740px) 85vw, (max-width: 1000px) 32vw, 360px"
            />
          </CaptureLink>
          <figcaption>
            <strong>{shot.title}</strong>
            <span>{shot.description}</span>
          </figcaption>
        </figure>
      ))}
    </div>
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
          <h2>잠든 사이의 소리를 분석하고, 변화하는 패턴을 기록하는 수면 매니저</h2>
          <p>
            취침 환경에 맞춘 소리 감지와 백그라운드 녹음, 코골이 의심·잠꼬대 의심(음성 감지) 기록의 기간별 추세 및 집중 시간대 시각화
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
            ["statistics", "기간별 통계와 데이터 시각화"],
            ["report", "통계 리포트 생성 및 공유"],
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
          <section id="statistics">
            <div className="kicker">03 / DATA VISUALIZATION</div>
            <h2>녹음 시간의 차이를 고려한 기간 비교</h2>
            <p>유효 녹음 시간을 분모로 시간당 감지 횟수와 지속 시간 비율을 비교하고 날짜별 변화와 실제 기록을 연결</p>
            <CaptureComparison captures={sleepStatisticsCaptures.slice(0, 2)} />
            <p className="sleep-caption">API 34 에뮬레이터 · 테스트 데이터 기반 Compose 화면</p>
            <SummaryRows rows={periodRows} />
            <h3 className="sleep-subheading">24시간 코골이 집중 시간대 히트맵</h3>
            <p>날짜별 실제 녹음 시간과 시간대별 감지 빈도를 색상으로 표현하고 선택한 셀에서 집계 근거 확인</p>
            <CaptureComparison captures={sleepStatisticsCaptures.slice(2)} />
            <p className="sleep-caption">API 34 에뮬레이터 · 테스트 데이터 기반 기본 화면 및 셀 선택 상세</p>
            <SummaryRows rows={heatmapRows} />
          </section>
          <section id="report">
            <div className="kicker">04 / REPORT &amp; SHARE</div>
            <h2>선택한 통계를 이미지 리포트로</h2>
            <p className="sleep-status">디자인 시안 · 구현 및 출력 검증 대기</p>
            <p>주간·월간 결과를 공유하기 위한 고정 해상도 리포트와 개인정보 표시 옵션 설계</p>
            <CaptureComparison captures={sleepReportCaptures.slice(0, 2)} className="sleep-share-preview" />
            <CaptureComparison captures={sleepReportCaptures.slice(2)} />
            <SummaryRows rows={reportRows} />
          </section>
          <section id="implementation">
            <div className="kicker">05 / IMPLEMENTATION NOTES</div>
            <h2>오디오 처리부터 통계 시각화까지</h2>
            {sleepNotes.map(({ title, problem, method, effect, files }) => (
              <div className="sleep-note" key={title}>
                <h3>{title}</h3>
                <p>{problem}</p>
                <details>
                  <summary>{files.length ? "구현 방식과 관련 파일" : "구현 설계 및 확인 항목"}</summary>
                  <ol>{method.map((step) => <li key={step}>{step}</li>)}</ol>
                  {files.length > 0 && (
                    <>
                      <ul className="sleep-files" aria-label="관련 Kotlin 파일">
                        {files.map((file) => <li key={file}>{file}</li>)}
                      </ul>
                      <a className="evidence" href={github + "/DreamManagerAndroid"}>프로젝트 저장소 <ArrowUpRight size={14} /></a>
                    </>
                  )}
                </details>
                <p><strong>적용 효과</strong> {effect}</p>
              </div>
            ))}
          </section>
          <section id="privacy">
            <div className="kicker">06 / RECORDING &amp; PRIVACY</div>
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
              <br />기록 상세에서 소리 유형별 필터, 클립 다시 듣기와 개별 삭제, 시스템 파일 선택기를 통한 M4A 내보내기 지원
              <br />추가 저장소 권한 없이 선택한 위치에 원본 클립 복사본 저장
            </p>
          </section>
          <section id="validation">
            <div className="kicker">07 / VALIDATION</div>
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

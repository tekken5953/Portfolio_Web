import Link from "next/link";
import { CaptureGallery } from "../../../capture-gallery";
import { BookmarkDemo, SourceExcerpt } from "../../../news-demo";
import { Diagram } from "../../../components";
import { projects, github, source } from "../../../data";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
export const metadata = {
  title: "AI 뉴스 큐레이션 · 개발 기록",
  description:
    "네이버 뉴스를 크롤링해 헤드라인과 분야별 기사 목록을 구성하는 Android 앱. 기사 수집부터 키워드 정렬, Gemini 본문 요약까지의 구현 기록.",
};
export default function News() {
  const p = projects[0];
  return (
    <main id="top" className="wrap case">
      <Link className="back" href="/#projects">
        <ArrowLeft size={16} /> 대표 프로젝트
      </Link>
      <div className="casehero">
        <div>
          <div className="kicker">
            <i /> ANDROID CASE STUDY / 01
          </div>
          <h1>
            AI News<span>.</span>
          </h1>
          <h2>헤드라인부터 분야별 뉴스까지 한눈에</h2>
          <p>{p.summary}</p>
          <small>
            {p.year}　/　{p.role}
          </small>
          <div className="tags">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <CaptureGallery />
      </div>
      <div className="casebody">
        <aside>
          <a href="#overview">프로젝트 요약</a>
          <a href="#architecture">데이터 흐름</a>
          <a href="#deep">구현 노트</a>
          <a href={github + "/CrawringNewsWithAI"}>GitHub ↗</a>
        </aside>
        <article>
          <section id="overview">
            <div className="kicker">OVERVIEW</div>
            <h2>주요 소식은 헤드라인에서, 관심 분야는 탭에서</h2>
            <p>
              수집한 기사 중 헤드라인을 첫 탭에 모으고, 기사가 있는 분야마다
              별도 목록을 구성합니다. 목록에서는 관심 키워드가 담긴 제목을
              강조하고, 선택한 기사의 본문은 AI로 세 줄 요약합니다.
            </p>
          </section>
          <section id="architecture">
            <div className="kicker">ARCHITECTURE</div>
            <h2>기사 목록과 요약의 데이터 흐름</h2>
            <p>단계를 선택하면 처리 방식과 소스 파일을 볼 수 있습니다.</p>
            <Diagram />
            <p>
              Compose 화면은 MainContract를 통해 Presenter에 요청을 전달합니다. Presenter는 로딩 상태를 관리하고, Repository는 크롤러와 DAO를 연결합니다.
            </p>
            <details>
              <summary>Spring Boot 서버의 역할</summary>
              <p>
                Android 앱은 Jsoup으로 기사를 직접 수집합니다. 별도 Spring Boot 서버는 주기적 수집, 대표 URL 기준 중복 확인, 사용자별 북마크 조회를 담당합니다.
              </p>
              <a href={github + "/CrawringNewsWithAI_Server_SpringBoot"}>
                서버 소스 ↗
              </a>
            </details>
          </section>
          <section id="deep">
            <div className="kicker">IMPLEMENTATION NOTES</div>
            <h2>목록 페이징 · 요약 캐시 · 삭제 취소</h2>
            {[
              [
                "메모리에서 기사 15개씩 표시",
                "Presenter가 분야별 다음 인덱스와 로딩 상태를 관리합니다. 스크롤하면 Repository가 메모리에 있는 목록에서 다음 15개를 꺼냅니다.",
                "subList(startIdx, endIdx)",
                "data/NewsRepository.kt",
              ],
              [
                "기사 URL로 요약 재사용",
                "본문이 있을 때만 Gemini에 요약을 요청합니다. 결과는 기사 URL을 키로 Room에 저장하고, 같은 기사를 다시 열면 저장된 요약을 표시합니다.",
                "URL → Gemini → Room",
                "data/SummaryRepository.kt",
              ],
              [
                "직전 북마크 삭제 취소",
                "북마크는 목록에서 즉시 제거하고, 삭제한 항목은 잠시 보관합니다. Snackbar에서 실행 취소를 누르면 Presenter가 해당 북마크를 복원합니다.",
                "SnackbarResult.ActionPerformed",
                "view/NewsScreen.kt",
              ],
            ].map(([title, desc, code, path]) => (
              <div className="note" key={path}>
                <h3>{title}</h3>
                <p>{desc}</p>
                {path === "data/NewsRepository.kt" ? (
                  <SourceExcerpt />
                ) : (
                  <code>{code}</code>
                )}
                <a href={source + path}>
                  {path.split("/").pop()} <ArrowUpRight size={14} />
                </a>
                {path === "view/NewsScreen.kt" && <BookmarkDemo />}
              </div>
            ))}
            <details>
              <summary>첫 로딩과 추가 로딩 분리</summary>
              <p>
                탭을 처음 열 때는 현재 탭의 기사만 불러옵니다. 스크롤로 다음 15개를 불러올 때는 첫 로딩과 구분해 표시합니다.
              </p>
              <a
                href={
                  github +
                  "/CrawringNewsWithAI/commit/3d756516bb747161571767a3038f9f27e118086a"
                }
              >
                변경 이력 ↗
              </a>
            </details>
          </section>
          <Link className="back" href={projects[1].url}>다음 프로젝트 · {projects[1].name}<ArrowUpRight size={16} /></Link>
        </article>
      </div>
    </main>
  );
}

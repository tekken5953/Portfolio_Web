import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { milestones, newsComparison } from "./journey-data";
import styles from "./journey.module.css";

export function Journey() {
  return (
    <section id="about" className={`wrap section ${styles.journey}`}>
      <div className="kicker"><i /> DEVELOPER JOURNEY</div>
      <h2>About<span>.</span></h2>
      <div className={styles.columns}>
        <div>
          <h3>Android 개발 여정</h3>
          <p>
            Java로 시작한 뉴스 앱 개발에서 날씨 데이터와 IoT 장비 연동을 거쳐
            Kotlin·Compose 기반 AI 서비스 개발로 경험 확장
          </p>
          <small>대전대학교 컴퓨터공학부 · 2014.02 — 2021.02</small>
          <ol className={styles.timeline} aria-label="연도별 프로젝트와 경력">
            {milestones.map(({ year, entries }) => (
              <li key={year}>
                <strong>{year}</strong>
                <div>
                  {entries.map(entry => (
                    <Link href={entry.href} key={entry.href}>
                      <span>{entry.title} <ArrowUpRight size={14} aria-hidden="true" /></span>
                      <small>{entry.detail}</small>
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3>매체를 고르는 앱에서, 기사를 요약하는 앱까지</h3>
          <p>10년 간격으로 개발한 두 뉴스 앱의 탐색 방식과 기술 비교</p>
          <div className={styles.comparison}>
            {newsComparison.map(app => (
              <article key={app.name}>
                <Link href={app.href} className={styles.preview}>
                  <time dateTime={app.year}>{app.year}</time>
                  <h4>{app.name} <ArrowUpRight size={18} aria-hidden="true" /></h4>
                  <div className={styles.screen}>
                    <Image src={app.screen.src} width={app.screen.width} height={app.screen.height}
                      alt={app.screen.alt} sizes="(max-width: 520px) 40vw, 214px" />
                  </div>
                </Link>
                <dl>
                  <div><dt>탐색</dt><dd>{app.search}</dd></div>
                  <div><dt>열람</dt><dd>{app.reading}</dd></div>
                  <div><dt>저장</dt><dd>{app.storage}</dd></div>
                  <div><dt>적용 기술</dt><dd>{app.stack}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ProjectReader } from "../../../project-reader";
import { ProjectFacts, NextProject, Implementation } from "../../../project-detail";
import { CodeExcerpt } from "../../../code-excerpt";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { archiveProjects, getArchiveProject, movieCaptures } from "../../../archive-data";
import { CaptureLink } from "../../../capture-viewer";
import { MoviePlayerGifs } from "../../../components";
import { CaptureGallery } from "../../../capture-gallery";

export function generateStaticParams() {
  return archiveProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getArchiveProject(slug);
  return project
    ? { title: `${project.name} · 개발 기록`, description: project.summary }
    : { title: "프로젝트를 찾을 수 없음" };
}

export default async function ArchiveProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getArchiveProject(slug);
  if (!project) notFound();

  return (
    <main id="top" className={`wrap case archive-case ${project.accent}`}>
      <Link className="back" href="/#archive"><ArrowLeft size={16} /> 프로젝트 기록</Link>
      <div className="casehero">
        <div>
          <div className="kicker"><i /> ANDROID CASE STUDY / ARCHIVE</div>
          <h1>{project.en}<span>.</span></h1>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <ProjectFacts project={project} />
          <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        {project.screenshots ? (
          <CaptureGallery
            project={project.slug}
            captures={project.screenshots.map((shot) => ({ ...shot, description: shot.alt }))}
          />
        ) : project.image ? (
          <figure className="archive-visual archive-photo">
            <CaptureLink captures={movieCaptures} index={0}>
              <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} priority />
            </CaptureLink>
            <figcaption>NOTION / PROJECT IMAGE</figcaption>
          </figure>
        ) : (
          <ArchiveVisual project={project} />
        )}
      </div>
      {project.slug === "movie-player" && <MoviePlayerGifs captures={movieCaptures} />}
      <div className="casebody">
        <ProjectReader
          sections={[
            ["overview", "프로젝트 요약"],
            ["flow", "동작 흐름"],
            ["deep", "핵심 구현"],
            ...(project.limitation ? [["limits", "확인 범위와 개선"] as [string, string]] : []),
          ]}
          source={project.notion}
          label="Notion 프로젝트"
        />
        <article>
          <section id="overview">
            <div className="kicker">OVERVIEW</div>
            <h2>{project.overview}</h2>
            <p>{project.context}</p>
          </section>
          <section id="flow">
            <div className="kicker">DATA FLOW</div>
            <h2>사용자 입력에서 결과까지</h2>
            <div className="archive-flow">{project.flow.map((step, index) => <div key={step}><small>0{index + 1}</small><strong>{step}</strong>{index < project.flow.length - 1 && <span>→</span>}</div>)}</div>
          </section>
          <section id="deep">
            <div className="kicker">IMPLEMENTATION NOTES</div>
            <h2>핵심 구현 흐름</h2>
            {project.notes.map((note) => (
              <div className="note" key={note.title}>
                <h3>{note.title}</h3>
                <Implementation {...note} />
                {note.code && <CodeExcerpt file={note.sourceLabel} lang="java" code={note.code} />}
                <a href={note.source ?? project.source}>{note.sourceLabel} <ArrowUpRight size={14} /></a>
              </div>
            ))}
          </section>
          {project.limitation && (
            <section id="limits">
              <div className="kicker">SCOPE &amp; NEXT</div>
              <h2>확인 범위와 개선 방향</h2>
              <p>{project.limitation}</p>
            </section>
          )}
          <div className="archive-links">
            <a className="back" href={project.source}>GitHub 원본 코드 <ArrowUpRight size={16} /></a>
            <Link className="back" href="/#archive">다른 프로젝트 보기 <ArrowUpRight size={16} /></Link>
          </div>
          <NextProject slug={project.slug} />
        </article>
      </div>
    </main>
  );
}

function ArchiveVisual({ project }: { project: (typeof archiveProjects)[number] }) {
  return <figure className="archive-visual" aria-label={`${project.name} 공개 이미지 자료 없음`}>
    <div className="visual-grid"><span>PROJECT ARCHIVE</span><strong>{project.en}</strong><div className="visual-line" /><small>PUBLIC IMAGE ASSET / NOT AVAILABLE</small></div>
    <figcaption>Notion 공개 이미지 확인 범위 없음 · 설명용 시각 패널</figcaption>
  </figure>;
}

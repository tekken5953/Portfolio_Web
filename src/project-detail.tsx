import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { archiveProjects } from "./archive-data";
import { archive, projects, sleepCover, newsCaptures } from "./data";
import { controllerScreens } from "./controller-data";
import { contributions } from "./project-facts";

export function ProjectFacts({
  project,
}: {
  project: { slug: string; year: string; status?: string };
}) {
  const { team, role, release } = contributions[project.slug];
  const rows = [
    [project.year.length === 4 ? "개발 연도" : "개발 기간", project.year],
    ["팀 구성", team],
    ["담당 역할", role],
    ["배포", release],
    ["진행 상태", project.status],
  ];
  return (
    <dl className="project-facts">
      {rows.map(
        ([label, value]) =>
          value && (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ),
      )}
    </dl>
  );
}

const covers = {
  "sleep-manager": sleepCover.src,
  "ai-news": newsCaptures[2].src,
  weather: "/weather/cover.webp",
  "bluetooth-controller": controllerScreens[2].src,
};

const sequence = [
  ...projects.map((p) => ({ ...p, cover: covers[p.slug] })),
  ...archive.map(([, , , slug]) => {
    const p = archiveProjects.find((item) => item.slug === slug)!;
    return {
      ...p,
      url: "/projects/" + slug,
      cover: p.image?.src ?? p.screenshots?.[0].src,
    };
  }),
];

export function NextProject({ slug }: { slug: string }) {
  const index = sequence.findIndex((item) => item.slug === slug);
  const next = sequence[(index + 1) % sequence.length];
  return (
    <Link className="next-project" href={next.url}>
      {next.cover && (
        <Image src={next.cover} width={128} height={104} alt="" sizes="128px" />
      )}
      <div>
        <small>다음 프로젝트 · {next.year}</small>
        <h3>{next.name}</h3>
        <p>{next.summary}</p>
      </div>
      <ArrowUpRight aria-hidden="true" />
    </Link>
  );
}

export function Implementation({
  purpose,
  body,
  flow,
}: {
  purpose: string;
  body: string;
  flow: string;
}) {
  return (
    <dl className="implementation">
      <div>
        <dt>목적</dt>
        <dd>{purpose}</dd>
      </div>
      <div>
        <dt>구현</dt>
        <dd>{body}</dd>
      </div>
      <div>
        <dt>흐름</dt>
        <dd>{flow}</dd>
      </div>
    </dl>
  );
}

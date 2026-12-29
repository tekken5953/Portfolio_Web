import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { experience } from "./experience-data";
import { projects } from "./data";
import { archiveProjects } from "./archive-data";

const careerProjects = [
  ...projects,
  ...archiveProjects.map(project => ({
    ...project,
    url: `/projects/${project.slug}`,
  })),
];

export function Experience() {
  return (
    <section id="experience" className="wrap split experience">
      <div>
        <div className="kicker"><i /> PROFESSIONAL EXPERIENCE</div>
        <h2>Experience<span>.</span></h2>
      </div>
      <ol className="career-timeline">
        {experience.map((job) => (
          <li key={job.company} className="career-entry">
            <div className="career-period">
              <time dateTime={job.start}>{job.start.replace("-", ".")}</time>
              {" — "}
              <time dateTime={job.end}>{job.end.replace("-", ".")}</time>
            </div>
            <h3>{job.company}</h3>
            <p className="career-role">{job.role}</p>
            <ul className="career-duties">
              {job.duties.map(duty => <li key={duty}>{duty}</li>)}
            </ul>
            {job.tags.length > 0 && (
              <div className="tags">{job.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            )}
            {job.projects.length > 0 && (
              <div className="career-projects">
                <small>관련 프로젝트</small>
                {careerProjects.filter(project => job.projects.includes(project.slug)).map(project => (
                  <Link key={project.slug} href={project.url}>
                    <span>{project.name}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AiDevelopmentArt, ServicePlanningChart } from "./components";
import { competencies } from "./competency-data";
import { controllerScreens } from "./controller-data";

export function Competencies() {
  const shot = controllerScreens[2];
  return (
    <section className="competencies" aria-labelledby="competencies-title">
      <div className="wrap section">
        <div className="kicker"><i /> CORE COMPETENCIES</div>
        <h2 id="competencies-title">핵심 역량<span>.</span></h2>
        <div className="competency-grid">
          {competencies.map(item => (
            <article className={`competency competency-${item.id}`} key={item.id}>
              <div className="competency-visual">
                {item.id === "android" && <ServicePlanningChart />}
                {item.id === "iot" && <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 740px) 90vw, 400px" />}
                {item.id === "ai" && <AiDevelopmentArt />}
              </div>
              <div className="competency-copy">
                <small>{item.en}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="competency-links">
                  {item.projects.map(project => (
                    <Link key={project.href} href={project.href}>
                      {project.name}<ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

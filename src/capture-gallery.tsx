import Image from "next/image";
import { newsCaptures } from "./data";
import { CaptureLink } from "./capture-viewer";

export function CaptureGallery({ captures = newsCaptures, project = "ai-news" }: {
  captures?: Array<(typeof newsCaptures)[number] & { width?: number; height?: number }>;
  project?: string;
}) {
  return (
    <section className="capture-gallery" data-project={project} aria-label="실제 앱 화면">
      <div className="capture-device">
        <div className="capture-track">
          {captures.map((shot, index) => (
            <CaptureLink key={shot.src} captures={captures} index={index}>
              <Image src={shot.src} alt={shot.alt} width={shot.width ?? 880} height={shot.height ?? 1907}
                sizes={project === "controller"
                  ? "(max-width:740px) 88vw, 560px"
                  : project === "lunch-betting"
                    ? "(max-width:740px) 88vw, 360px"
                    : "(max-width:740px) 48vw, 220px"}
                unoptimized={project === "lunch-betting"}
                loading={index === 0 ? "eager" : "lazy"} />
            </CaptureLink>
          ))}
        </div>
      </div>
      <div className="capture-menu">
        <strong>실제 앱 화면</strong>
        <div className="capture-options">
          {captures.map((shot, index) => (
            <label key={shot.src} className="capture-choice">
              <input type="radio" name={project + "-capture"} value={index} defaultChecked={index === 0} />
              <small aria-hidden="true">0{index + 1}</small> {shot.title}
            </label>
          ))}
        </div>
        <div className="capture-descriptions">
          {captures.map(shot => <p key={shot.src}>{shot.description}</p>)}
        </div>
      </div>
    </section>
  );
}

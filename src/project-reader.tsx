"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Copy } from "lucide-react";

export function ProjectReader({
  sections,
  source,
  label,
}: {
  sections: [string, string][];
  source: string;
  label: string;
}) {
  const [active, setActive] = useState(sections[0][0]);
  const [expanded, setExpanded] = useState(false);
  const bar = useRef<HTMLProgressElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    const article = targets[0]?.closest("article");
    if (!article) return;
    const update = () => {
      const end = article.getBoundingClientRect().bottom + window.scrollY;
      const distance = Math.max(1, end - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / distance));
      if (bar.current) bar.current.value = progress;
      const boundary = toggle.current?.offsetHeight ? 145 : 110;
      const index = targets.findLastIndex(
        (el) => el && el.getBoundingClientRect().top <= boundary,
      );
      setActive(
        sections[progress === 1 ? sections.length - 1 : Math.max(0, index)][0],
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(article);
    observer.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <>
      <progress
        ref={bar}
        className="reading-progress"
        aria-label="읽기 진행률"
        max={1}
      />
      <aside
        aria-label="프로젝트 목차"
        onKeyDown={(event) => {
          if (event.key === "Escape" && expanded) {
            setExpanded(false);
            toggle.current?.focus();
          }
        }}
      >
        <button
          ref={toggle}
          className="toc-toggle"
          aria-controls="project-sections"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          목차 <span>{sections.find(([id]) => id === active)?.[1]}</span>
          <ChevronDown size={17} aria-hidden="true" />
        </button>
        <div id="project-sections">
          {sections.map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={id === active ? "location" : undefined}
              onClick={() => setExpanded(false)}
            >
              {title}
            </a>
          ))}
          <a href={source}>{label} ↗</a>
        </div>
      </aside>
    </>
  );
}

export function CopyCode({ code }: { code: string }) {
  const [status, setStatus] = useState("복사");
  useEffect(() => {
    if (status === "복사") return;
    const timer = setTimeout(() => setStatus("복사"), 3000);
    return () => clearTimeout(timer);
  }, [status]);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setStatus("복사 완료");
        } catch {
          setStatus("복사 실패 · 직접 선택");
        }
      }}
    >
      <Copy size={14} aria-hidden="true" />
      <span aria-live="polite">{status}</span>
    </button>
  );
}

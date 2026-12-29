"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./capture-viewer.module.css";

type Capture = { src: string; title: string; alt: string };

export function CaptureLink({
  captures,
  index,
  children,
  inline = false,
}: {
  captures: Capture[];
  index: number;
  children: ReactNode;
  inline?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);
  const shot = captures[index];

  return (
    <>
      <a
        ref={trigger}
        className={inline ? undefined : styles.trigger}
        href={shot.src}
        aria-label={inline ? undefined : shot.title + " 캡처 크게 보기"}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
        {!inline && <Maximize2 className={styles.expand} aria-hidden="true" />}
      </a>
      {open &&
        createPortal(
          <CaptureViewer
            captures={captures}
            initial={index}
            onDismiss={() => {
              setOpen(false);
              trigger.current?.focus({ preventScroll: true });
            }}
          />,
          document.body,
        )}
    </>
  );
}

function CaptureViewer({
  captures,
  initial,
  onDismiss,
}: {
  captures: Capture[];
  initial: number;
  onDismiss: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const shot = captures[index];
  const multiple = captures.length > 1;

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const { scrollX, scrollY } = window;
    modal.showModal();
    return () => {
      modal.close();
      if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
        window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      }
    };
  }, []);

  useLayoutEffect(() => {
    const frame = stage.current!;
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
    frame.scrollTop = (frame.scrollHeight - frame.clientHeight) / 2;
  }, [zoomed, index]);

  function move(step: number) {
    setZoomed(false);
    setIndex((current) => (current + step + captures.length) % captures.length);
  }

  function dismiss() {
    dialog.current?.close();
    onDismiss();
  }

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-label="앱 화면 확대 보기"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        if (
          zoomed &&
          event.target === stage.current &&
          event.key.startsWith("Arrow")
        )
          return;
        if (
          multiple &&
          (event.key === "ArrowLeft" || event.key === "ArrowRight")
        ) {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
        if (event.key === "Tab") {
          const controls = event.currentTarget.querySelectorAll<HTMLElement>(
            "button, [tabindex='0']",
          );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey ? event.target === first : event.target === last) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }
      }}
    >
      <div className={styles.toolbar}>
        <div className={styles.caption} aria-live="polite" aria-atomic="true">
          <span>
            {index + 1} / {captures.length}
          </span>
          <strong>{shot.title}</strong>
        </div>
        <button
          type="button"
          aria-label={zoomed ? "화면에 맞추기" : "두 배 확대"}
          onClick={() => setZoomed(!zoomed)}
        >
          {zoomed ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button
          type="button"
          aria-label="확대 화면 닫기"
          onClick={dismiss}
          autoFocus
        >
          <X />
        </button>
      </div>
      <div
        ref={stage}
        className={styles.stage}
        data-zoomed={zoomed}
        tabIndex={zoomed ? 0 : -1}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          start.current =
            !zoomed && multiple && event.touches.length === 1
              ? { x: touch.clientX, y: touch.clientY }
              : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={(event) => {
          const origin = start.current;
          start.current = null;
          if (!origin || event.touches.length) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - origin.x;
          const dy = touch.clientY - origin.y;
          if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5)
            move(dx < 0 ? 1 : -1);
        }}
      >
        <div className={styles.canvas}>
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            unoptimized
            loading="eager"
          />
        </div>
      </div>
      {multiple && (
        <div className={styles.controls}>
          <button type="button" onClick={() => move(-1)}>
            <ChevronLeft /> 이전 화면
          </button>
          <button type="button" onClick={() => move(1)}>
            다음 화면 <ChevronRight />
          </button>
        </div>
      )}
    </dialog>
  );
}

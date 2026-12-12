"use client";
import { useState } from "react";
import { BookmarkMinus, RotateCcw } from "lucide-react";
export const excerpt = `val endIdx = (startIdx + pageSize).coerceAtMost(allFiltered.size)
if (startIdx < endIdx) {
    allFiltered.subList(startIdx, endIdx).toList()
} else {
    null
}`;
export function SourceExcerpt() {
  const [message, setMessage] = useState("복사");
  return (
    <div className="excerpt">
      <div>
        <span>NewsRepository.kt</span>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(excerpt);
              setMessage("복사됨");
            } catch {
              setMessage("직접 선택해 복사");
            }
          }}
        >
          {message}
        </button>
      </div>
      <pre>
        <code>
          {excerpt.split("\n").map((s, i) => (
            <span key={i}>
              <b aria-hidden="true">{i + 1}</b>
              {s
                .split(/\b(val|if|else|null)\b/)
                .map((t, j) => (j % 2 ? <em key={j}>{t}</em> : t))}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
const articles = [
  "Android의 화면 상태 관리",
  "측정기와 앱을 연결하는 방법",
  "기사 요약을 기기에 저장하기",
];
export function BookmarkDemo() {
  const [items, setItems] = useState([0, 1, 2]);
  const [removed, setRemoved] = useState<number | null>(null);
  return (
    <figure className="demo">
      <figcaption>
        BOOKMARK LAB <span>웹 시뮬레이션 · 예시 기사</span>
      </figcaption>
      <div className="demodevice">
        <i />
        <small>AI NEWS</small>
        <h3>
          내 북마크 <span>{items.length}</span>
        </h3>
        {items.map((id) => (
          <div className="demoitem" key={id}>
            <span>{articles[id]}</span>
            <button
              aria-label={articles[id] + " 삭제"}
              onClick={() => {
                setItems(items.filter((n) => n !== id));
                setRemoved(id);
              }}
            >
              <BookmarkMinus size={17} />
            </button>
          </div>
        ))}
        {items.length === 0 && <p>저장한 기사가 없습니다.</p>}
        <div className="snack" aria-live="polite">
          {removed !== null ? (
            <>
              <span>북마크를 삭제했습니다.</span>
              <button
                onClick={() => {
                  setItems([...items, removed].sort());
                  setRemoved(null);
                }}
              >
                <RotateCcw size={12} /> 취소
              </button>
            </>
          ) : (
            <span>북마크 아이콘으로 삭제해 보세요.</span>
          )}
        </div>
      </div>
    </figure>
  );
}

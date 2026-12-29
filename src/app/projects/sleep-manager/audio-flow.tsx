"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { audioStages } from "../../../sleep-manager-data";

export function AudioFlow() {
  const [selected, select] = useState(0);
  const stage = audioStages[selected];

  return (
    <div className="diagram audio-flow">
      <div className="nodes" role="group" aria-label="오디오 분석 단계">
        {audioStages.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === index}
            aria-controls="audio-stage"
            onClick={() => select(index)}
          >
            <small>0{index + 1}</small>
            {label}
            {index < audioStages.length - 1 && <ArrowDown size={14} aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div id="audio-stage" aria-live="polite" aria-atomic="true">
        <div className="kicker">0{selected + 1} / {stage.label}</div>
        <h3>{stage.title}</h3>
        <p>{stage.body}</p>
        <ul className="sleep-files" aria-label="관련 Kotlin 파일">
          {stage.files.map((file) => <li key={file}>{file}</li>)}
        </ul>
      </div>
    </div>
  );
}

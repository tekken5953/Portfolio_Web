import { codeToTokens } from "shiki";
import { CopyCode } from "./project-reader";

export async function CodeExcerpt({
  code,
  file,
  lang,
}: {
  code: string;
  file: string;
  lang: "kotlin" | "java";
}) {
  const { tokens } = await codeToTokens(code, { lang, theme: "github-dark" });
  return (
    <div className="excerpt">
      <div>
        <span>{file}</span>
        <CopyCode code={code} />
      </div>
      <pre tabIndex={0} aria-label={file}>
        <code>
          {tokens.map((line, i) => (
            <span className="code-line" key={i}>
              {line.map((token) => (
                <span key={token.offset} style={{ color: token.color }}>
                  {token.content}
                </span>
              ))}
              {i < tokens.length - 1 && "\n"}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

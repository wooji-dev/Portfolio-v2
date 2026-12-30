import { useRef, useState } from "react";
import type { CaseStudy } from "../data/projectStories";
import codeEvidence from "../data/codeEvidence.json";
import { codeLabels } from "../data/englishMedia";

const kindLabels = {
  "문제 해결": "Troubleshooting",
  "설계와 구현": "Design and implementation",
  "성능 비교": "Performance testing",
  "협업과 피드백": "Collaboration and feedback",
};
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const paragraphs = (items: string[]) =>
  items.map((text) => <p key={text}>{text}</p>);

export function ProjectDemos({
  project,
  en,
}: {
  project: CaseStudy;
  en: boolean;
}) {
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const demos = project.demos ?? [];
  const demo = demos[index];
  if (!demo) return null;
  const captionId = `${project.id}-demo-caption`;
  return (
    <section
      className="case-demos"
      aria-labelledby={`${project.id}-demos-title`}
    >
      <h3 id={`${project.id}-demos-title`}>
        {en ? "Video demos" : "시연 영상"}
      </h3>
      <p className="demo-format">
        {en
          ? "Silent screen recordings of the original Korean interface."
          : "한국어 화면을 소리 없이 녹화한 영상입니다."}
      </p>
      <div
        className="filter-list"
        role="group"
        aria-label={en ? "Choose a demo" : "시연 영상 선택"}
      >
        {demos.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              if (i === index) return;
              video.current?.pause();
              setIndex(i);
            }}
          >
            {item.title}
          </button>
        ))}
      </div>
      <figure className="case-demo-figure">
        <div className="case-demo-media">
          <video
            key={demo.id}
            ref={video}
            poster={asset(demo.poster)}
            width={demo.width}
            height={demo.height}
            controls
            playsInline
            preload="metadata"
            aria-label={
              en
                ? `${project.name} ${demo.title} demo`
                : `${project.name} ${demo.title} 시연 영상`
            }
            aria-describedby={captionId}
          >
            {demo.webm && <source src={asset(demo.webm)} type="video/webm" />}
            <source src={asset(demo.src)} type="video/mp4" />
            {en
              ? "Please use a browser that supports video."
              : "영상을 지원하는 브라우저에서 확인해 주세요."}
          </video>
        </div>
        <figcaption id={captionId} aria-live="polite" aria-atomic="true">
          <div className="case-demo-caption">
            <h4>{demo.title}</h4>
            <span>
              <span className="sr-only">{en ? "Duration " : "재생 시간 "}</span>
              {demo.duration}
            </span>
          </div>
          <p>{demo.caption}</p>
        </figcaption>
      </figure>
    </section>
  );
}

export function DetailedCaseBody({
  project,
  en,
}: {
  project: CaseStudy;
  en: boolean;
}) {
  return (
    <div className="case-body detailed-case-body">
      <section>
        <div className="case-section-label">
          <h3>
            {en ? (
              "How it works"
            ) : (
              <>
                만든 배경과
                <br />
                사용 방법
              </>
            )}
          </h3>
        </div>
        <div>
          <p>{project.background}</p>
          <p>{project.usage}</p>
        </div>
      </section>
      <section>
        <div className="case-section-label">
          <h3>{en ? "My contribution" : "내가 맡은 일"}</h3>
        </div>
        <div>
          {project.contributions.map((item) => (
            <div className="case-paragraph-group" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      {project.cases.map((item, index) => (
        <details
          key={index}
          className="detailed-case"
          id={`${project.id}-case-${index}`}
          open={index === 0}
        >
          <summary>
            <h3 className="case-section-label">
              <span>
                {String(index + 1).padStart(2, "0")} /{" "}
                {en ? kindLabels[item.kind] : item.kind}
              </span>
              {item.title}
            </h3>
          </summary>
          <div className="case-reading">
            <h4>{en ? "Problem and impact" : "문제와 영향"}</h4>
            <p>{item.problem}</p>
            <h4>{en ? "Investigation" : "원인과 조건을 확인한 과정"}</h4>
            {paragraphs(item.investigation)}
            <h4>{en ? "Why I chose this approach" : "선택 이유"}</h4>
            {paragraphs(item.decision)}
            <h4>{en ? "Implementation" : "구현 과정"}</h4>
            {paragraphs(item.implementation)}
            <h4>{en ? "Comparison" : "변경 전후와 처리 방식 비교"}</h4>
            <div className="case-comparison">
              <table>
                <caption className="sr-only">{item.title}</caption>
                <thead>
                  <tr>
                    <th scope="col">{en ? "Aspect" : "비교 항목"}</th>
                    <th scope="col">
                      {en
                        ? "Before or potential risk"
                        : "이전 상태 또는 고려한 위험"}
                    </th>
                    <th scope="col">{en ? "Change" : "변경 및 구현한 처리"}</th>
                  </tr>
                </thead>
                <tbody>
                  {item.comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.before}</td>
                      <td>{row.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {item.comparisonNote && (
              <p className="case-source-note">{item.comparisonNote}</p>
            )}
            {item.evidence?.map((key) => {
              const name = key as keyof typeof codeEvidence;
              const source = codeEvidence[name];
              const label = en ? codeLabels[name] : source.label;
              return (
                <figure className="case-code" key={key}>
                  <figcaption>{label}</figcaption>
                  <pre
                    role="region"
                    tabIndex={0}
                    aria-label={`${item.title}, ${label}`}
                  >
                    <code lang={/[가-힣]/.test(source.code) ? "ko" : "en"}>
                      {source.code}
                    </code>
                  </pre>
                </figure>
              );
            })}
            <h4>{en ? "What I verified" : "검증 결과"}</h4>
            {paragraphs(item.validation.results)}
            <p>{item.validation.limit}</p>
            <p className="case-source-note">
              {en ? "Source" : "근거"} / {item.validation.basis}
            </p>
          </div>
        </details>
      ))}
      <section>
        <div className="case-section-label">
          <h3>{en ? "Technology choices" : "기술을 적용한 이유"}</h3>
        </div>
        <div>
          {project.choices.map((item) => (
            <div className="case-paragraph-group" key={item.technology}>
              <h4>{item.technology}</h4>
              <p>{item.reason}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <div className="case-section-label">
          <h3>{en ? "Results" : "프로젝트 결과"}</h3>
        </div>
        <div>
          <h4>{project.result}</h4>
          {project.resultContext && <p>{project.resultContext}</p>}
          {paragraphs(project.outcomes)}
        </div>
      </section>
    </div>
  );
}

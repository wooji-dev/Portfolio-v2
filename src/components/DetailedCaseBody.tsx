import { useRef, useState } from "react";
import type { CaseStudy } from "../data/projectStories";
import codeEvidence from "../data/codeEvidence.json";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const paragraphs = (items: string[]) => items.map((text) => <p key={text}>{text}</p>);

export function ProjectDemos({ project }: { project: CaseStudy }) {
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const demos = project.demos ?? [];
  const demo = demos[index];
  if (!demo) return null;
  const captionId = `${project.id}-demo-caption`;
  return <section className="case-demos" aria-labelledby={`${project.id}-demos-title`}>
    <h3 id={`${project.id}-demos-title`}>시연 영상</h3>
    <div className="filter-list" role="group" aria-label="시연 영상 선택">
      {demos.map((item, i) => <button key={item.id} type="button" aria-pressed={i === index} onClick={() => {
        if (i === index) return;
        video.current?.pause();
        setIndex(i);
      }}>{item.title}</button>)}
    </div>
    <figure className="case-demo-figure">
      <div className="case-demo-media">
        <video key={demo.id} ref={video} poster={asset(demo.poster)} width={demo.width} height={demo.height}
          controls playsInline preload="metadata" aria-label={`${project.name} ${demo.title} 시연 영상`} aria-describedby={captionId}>
          {demo.webm && <source src={asset(demo.webm)} type="video/webm" />}
          <source src={asset(demo.src)} type="video/mp4" />
          영상을 지원하는 브라우저에서 확인해 주세요.
        </video>
      </div>
      <figcaption id={captionId}>
        <div className="case-demo-caption"><h4>{demo.title}</h4><span aria-label={`재생 시간 ${demo.duration}`}>{demo.duration}</span></div>
        <p>{demo.caption}</p>
      </figcaption>
    </figure>
  </section>;
}

export function DetailedCaseBody({ project }: { project: CaseStudy }) {
  return <div className="case-body detailed-case-body">
    <section>
      <div className="case-section-label"><h3>만든 배경과<br />사용 방법</h3></div>
      <div><p>{project.background}</p><p>{project.usage}</p></div>
    </section>
    <section>
      <div className="case-section-label"><h3>내가 맡은 일</h3></div>
      <div>{project.contributions.map((item) => <div className="case-paragraph-group" key={item.title}><h4>{item.title}</h4><p>{item.description}</p></div>)}</div>
    </section>
    {project.cases.map((item, index) => <details key={item.title} className="detailed-case" id={`${project.id}-case-${index}`} open={index === 0}>
      <summary><div className="case-section-label"><span>{String(index + 1).padStart(2, "0")} / {item.kind}</span><h3>{item.title}</h3></div><span className="case-toggle-icon" aria-hidden="true">+</span></summary>
      <div className="case-reading">
        <h4>문제와 영향</h4><p>{item.problem}</p>
        <h4>원인과 조건을 확인한 과정</h4>{paragraphs(item.investigation)}
        <h4>선택 이유</h4>{paragraphs(item.decision)}
        <h4>구현 과정</h4>{paragraphs(item.implementation)}
        <h4>변경 전후와 처리 방식 비교</h4>
        <div className="case-comparison"><table>
          <thead><tr><th>비교 항목</th><th>이전 상태 또는 고려한 위험</th><th>변경 및 구현한 처리</th></tr></thead>
          <tbody>{item.comparison.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.before}</td><td>{row.after}</td></tr>)}</tbody>
        </table></div>
        {item.comparisonNote && <p className="case-source-note">{item.comparisonNote}</p>}
        {item.evidence?.map((key) => {
          const source = codeEvidence[key as keyof typeof codeEvidence];
          return <figure className="case-code" key={key}><figcaption>{source.label}</figcaption><pre tabIndex={0} aria-label={source.label}><code>{source.code}</code></pre></figure>;
        })}
        <h4>검증 결과</h4>{paragraphs(item.validation.results)}<p>{item.validation.limit}</p>
        <p className="case-source-note">근거: {item.validation.basis}</p>
      </div>
    </details>)}
    <section>
      <div className="case-section-label"><h3>기술을 적용한 이유</h3></div>
      <div>{project.choices.map((item) => <div className="case-paragraph-group" key={item.technology}><h4>{item.technology}</h4><p>{item.reason}</p></div>)}</div>
    </section>
    <section>
      <div className="case-section-label"><h3>프로젝트 결과</h3></div>
      <div><h4>{project.result}</h4>{project.resultContext && <p>{project.resultContext}</p>}{paragraphs(project.outcomes)}</div>
    </section>
  </div>;
}

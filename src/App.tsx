import { useEffect, useRef, useState } from "react";
import { projects } from "./data/projects";
import { profile } from "./data/profile";
import { caseStudies } from "./data/projectStories";
import { DetailedCaseBody, ProjectDemos } from "./components/DetailedCaseBody";
import { useHeroInteraction } from "./hooks/useHeroInteraction";
import type { Project } from "./types";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const filters = [
  "All work",
  "Finance",
  "AI & Automation",
  "Web & Data",
] as const;
const categoryLabels: Record<string, string> = {
  "All work": "전체",
  Finance: "금융",
  "AI & Automation": "AI와 자동화",
  "Web & Data": "웹과 데이터",
};
const stackGroups = [
  {
    title: "Java, Spring Boot, Redis",
    number: "01",
    description:
      "신한투자증권 인턴 과제로 Java와 Spring Boot 기반의 로그 분석 도구 AIOps를 개발하고, 미등록 오류의 AI 분석을 비동기로 처리했습니다. 모의투자 플랫폼에서는 인증과 시세 조회 API를, 소수점 투자 플랫폼에서는 사용자 인증과 거래 전 인증을 개발했습니다. 주문 상태 처리와 DB 락은 팀원과 함께 구현했습니다.",
  },
  {
    title: "JavaScript, TypeScript, React, Next.js",
    number: "02",
    description:
      "에코마케팅에서 JavaScript로 자사몰 화면과 A/B 테스트 플랫폼을 개발하고, 사용자 행동 데이터를 수집해 화면 개선에 활용했습니다. 소수점 투자 플랫폼에서는 React와 Next.js 기반 프론트엔드를 전담했습니다. 서버 데이터와 화면 상태를 나누고, 주문 접수와 체결에 맞춰 자산과 주문 목록을 갱신했습니다.",
  },
  {
    title: "MCP, Claude API, Dify",
    number: "03",
    description:
      "디자인 정보 조회와 파일 출력을 MCP 도구로 연결했습니다. 알고리즘 학습 플랫폼에서는 풀이 이력을 AI 분석에 전달하고, 인턴 과제로 개발한 AIOps에서는 운영자가 원본 로그와 분석 근거를 검토하도록 구성했습니다.",
  },
  {
    title: "AWS, GitHub Actions, CodeDeploy, PM2",
    number: "04",
    description:
      "알고리즘 학습 플랫폼의 배포 과정을 연결하고, 설정 파일 유실과 인증 실패를 수정했습니다. 설정 복원 후 앱을 다시 실행하고 실제 로그인까지 확인했습니다.",
  },
];

function Arrow({
  diagonal = false,
  className = "",
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.id === "pocketstock")
    return (
      <div className="project-visual pocket-visual" aria-hidden="true">
        <div className="phone-pair">
          <img
            src={asset("shots/pocketstock-1.jpg")}
            alt=""
            width="540"
            height="1174"
            loading="lazy"
          />
          <img
            src={asset("shots/pocketstock-2.jpg")}
            alt=""
            width="540"
            height="1174"
            loading="lazy"
          />
        </div>
      </div>
    );
  if (project.id === "aiops" || project.id === "solmate")
    return (
      <div
        className={`project-visual screen-visual ${project.id}-visual`}
        aria-hidden="true"
      >
        <img
          src={asset(
            project.id === "aiops"
              ? "imgs/aiops-dashboard.png"
              : "imgs/solmate-desktop.png",
          )}
          alt=""
          width={project.id === "aiops" ? 904 : 2880}
          height={project.id === "aiops" ? 597 : 1800}
          loading="lazy"
        />
      </div>
    );
  if (project.id === "mcp")
    return (
      <div
        className="project-visual legacy-visual mcp-visual"
        aria-hidden="true"
      >
        <div className="mcp-path">
          <span className="figma-mark">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="path-line" />
          <span className="code-mark">&lt;/&gt;</span>
        </div>
        <div className="mcp-legend">
          <span>DESIGN</span>
          <span>7 TOOLS</span>
          <span>CODE</span>
        </div>
        <span className="visual-caption">
          FIGMA REST API × MODEL CONTEXT PROTOCOL
        </span>
      </div>
    );
  if (project.id === "elo")
    return (
      <div
        className="project-visual legacy-visual elo-visual"
        aria-hidden="true"
      >
        <div className="test-columns">
          <div>
            <span>CONTROL</span>
            <b>A</b>
            <div className="test-bar" />
            <strong>2.7%</strong>
          </div>
          <div>
            <span>VARIANT</span>
            <b>B</b>
            <div className="test-bar" />
            <strong>3.9%</strong>
          </div>
        </div>
        <span className="visual-caption">
          고객 데이터 기반 개선 과정의 전환율
        </span>
      </div>
    );
  if (project.id === "solvps")
    return (
      <div
        className="project-visual legacy-visual solvps-visual"
        aria-hidden="true"
      >
        <div className="code-window">
          <div className="window-dots">
            <i />
            <i />
            <i />
            <span>learning.ts</span>
          </div>
          <code>
            <span className="code-purple">const</span> nextStep ={" "}
            <span className="code-green">await</span>
            <br />
            &nbsp; learning.<span className="code-blue">analyze</span>({"{"}
            <br />
            &nbsp;&nbsp; history:{" "}
            <span className="code-green">yourSolutions</span>,<br />
            &nbsp;&nbsp; direction:{" "}
            <span className="code-orange">'forward'</span>
            <br />
            &nbsp;{"}"});
            <br />
            <span className="code-comment">// keep solving, together.</span>
          </code>
        </div>
        <span className="visual-caption">
          학습 분석 흐름을 표현한 개념 코드
        </span>
      </div>
    );
  return (
    <div className="project-visual paytrace-visual" aria-hidden="true">
      <span>PayTrace</span>
      <Arrow diagonal />
    </div>
  );
}

function CaseStudy({
  project,
  onClose,
  motion,
}: {
  project: Project | undefined;
  onClose: () => void;
  motion: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!project || !element) return;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, [project]);
  useEffect(() => {
    if (!motion)
      dialog.current
        ?.querySelectorAll("video")
        .forEach((video) => video.pause());
  }, [motion, project]);
  if (!project) return null;
  const story = caseStudies.find((item) => item.id === project.id)!;
  const imageSlots = project.slots.filter((slot) => !slot.video);
  const showUsageMetadata =
    story.status !== "교육 팀 프로젝트" &&
    project.id !== "mcp" &&
    project.id !== "aiops";
  const metadata = [
    { label: "개발 기간", value: story.period },
    { label: "팀 구성", value: story.team },
    { label: "본인 역할", value: story.role },
    { label: "사용 대상", value: story.audience },
    { label: "수행 환경", value: story.status },
    { label: "주요 기술", value: story.tags.join(", ") },
    ...(showUsageMetadata
      ? [
          { label: "운영 기간과 상태", value: story.operation },
          { label: "이용 규모", value: story.users },
        ]
      : []),
  ];
  return (
    <dialog
      ref={dialog}
      className="case-dialog"
      aria-labelledby="case-title"
      onCancel={onClose}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="case-shell">
        <div className="case-toolbar">
          <span className="eyebrow">프로젝트 상세 / {project.year}</span>
          <button
            type="button"
            className="close-button"
            onClick={onClose}
            autoFocus
            aria-label="프로젝트 상세 닫기"
          >
            <span>닫기</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <header className="case-header">
          <span className="eyebrow">
            {categoryLabels[project.category ?? ""]}
          </span>
          <h2 id="case-title">{project.eyebrow}</h2>
          <p>{story.summary}</p>
          <span className="case-highlight">{story.result}</span>
        </header>
        <dl className="case-meta">
          {metadata.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        {imageSlots.length > 0 && (
          <div
            className={`case-gallery gallery-${project.slotLayout} gallery-${project.id}`}
          >
            {imageSlots.map((slot) => (
              <figure
                key={slot.title}
                className={`${slot.kind === "phone" ? "media-phone" : ""} ${slot.span === "full" ? "gallery-full" : ""}`}
              >
                {slot.src && (
                  <img
                    src={asset(slot.src)}
                    alt={slot.alt || slot.title}
                    width={slot.size?.w}
                    height={slot.size?.h}
                    loading="lazy"
                  />
                )}
                <figcaption>{slot.title}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <ProjectDemos key={project.id} project={story} />
        <DetailedCaseBody project={story} />
        <div className="case-bottom">
          <h3>배운 점</h3>
          <p>{story.learning}</p>
        </div>
      </div>
    </dialog>
  );
}

export default function App() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const [activeId, setActiveId] = useState<string>();
  const [menuOpen, setMenuOpen] = useState(false);
  const [motion, setMotion] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [activeSection, setActiveSection] = useState("top");
  const { heroRef } = useHeroInteraction(motion);
  const activeProject = projects.find((project) => project.id === activeId);
  const visibleProjects = projects.filter(
    (project) =>
      project.id !== "paytrace" &&
      (filter === "All work" || project.category === filter),
  );
  const showPayTrace = filter === "All work" || filter === "Finance";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setMotion(!media.matches);
    media.addEventListener("change", change);
    return () => {
      media.removeEventListener("change", change);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);
  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash.slice(1);
      setActiveId(
        projects.some((project) => project.id === hash) ? hash : undefined,
      );
      const legacy: Record<string, string> = {
        summary: "work",
        stack: "about",
        history: "experience",
      };
      if (legacy[hash]) document.getElementById(legacy[hash])?.scrollIntoView();
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main > section[id], footer[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!motion) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add("will-reveal");
        observer.observe(element);
      }
    });
    return () => {
      observer.disconnect();
      document
        .querySelectorAll(".will-reveal")
        .forEach((element) => element.classList.remove("will-reveal"));
    };
  }, [filter, motion]);

  function openProject(project: Project | undefined) {
    if (!project) return;
    setActiveId(project.id);
    window.location.hash = project.id;
  }
  function closeProject() {
    setActiveId(undefined);
    if (projects.some((project) => `#${project.id}` === window.location.hash))
      window.history.replaceState(null, "", "#work");
  }
  const navLinks = [
    ["experience", "Experience"],
    ["work", "Projects"],
    ["about", "About"],
    ["contact", "Contact"],
  ];
  return (
    <>
      <a href="#work" className="skip-link">
        프로젝트로 건너뛰기
      </a>
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="우정인 포트폴리오 홈">
          wooji<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "Close −" : "Menu +"}
        </button>
      </header>
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") setMenuOpen(false);
          }}
        >
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
              <Arrow diagonal />
            </a>
          ))}
        </nav>
      )}
      <main>
        <section className="hero" id="top" ref={heroRef}>
          <div className="hero-topline">
            <span>
              우정인 <span className="muted">/</span> 풀스택 개발자
            </span>
            <span>2026</span>
          </div>
          <div className="hero-main">
            <h1 className="hero-title-korean">
              <span className="hero-line">
                <span>사용자의 행동을 살피고,</span>
              </span>
              <span className="hero-line hero-line-accent">
                <span>화면부터 서버까지</span>
              </span>
              <span className="hero-line">
                <span>개발합니다.</span>
              </span>
            </h1>
          </div>
          <div className="hero-intro">
            <p>
              사용하기 쉬운 화면부터 안정적인 서비스까지.
              <br />
              프론트엔드와 백엔드를 연결하는 개발자 <strong>우정인</strong>
              입니다.
            </p>
            <div className="hero-actions">
              <a href="#work" className="pill-button primary-button">
                프로젝트 살펴보기
              </a>
              <a
                href={profile.github}
                className="pill-button primary-button"
                target="_blank"
                rel="noreferrer"
              >
                GitHub 보기
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>화면 개발 / 서버 개발 / AI와 자동화</span>
            <button
              type="button"
              className="motion-toggle"
              onClick={() => setMotion(!motion)}
              aria-pressed={motion}
              aria-label={motion ? "모션 끄기" : "모션 켜기"}
            >
              <span className="motion-indicator" aria-hidden="true" /> 모션{" "}
              {motion ? "켜짐" : "꺼짐"}
            </button>
          </div>
        </section>
        <section className="journey-section section-pad" id="experience">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">01 / 걸어온 길</span>
              <h2>경력과 교육</h2>
            </div>
            <p>
              사용자를 이해하는 일에서
              <br />
              서비스의 구조를 설계하는 일까지.
            </p>
          </div>
          <div className="journey-content">
            <div className="journey-list">
              {[
                {
                  date: "2026.07 ~ 2026.09",
                  company: "신한투자증권",
                  role: "ICT기획운영부 인턴",
                  description:
                    "인턴 과제로 로그 분석 도구 AIOps 기획, 설계, 개발 및 최종 발표.",
                  tag: "경력",
                },
                {
                  date: "2025.12 ~ 2026.07",
                  company: "프로디지털아카데미 7기",
                  role: "신한투자증권 / 970시간 수료",
                  description:
                    "금융 플랫폼과 클라우드, 풀스택 개발 학습. 우수 수료생 선정. Pocket Stock 최종 프로젝트 최우수상.",
                  tag: "교육",
                },
                {
                  date: "2024.05 ~ 2025.12",
                  company: "에코마케팅",
                  role: "마케팅테크팀 프론트엔드 개발",
                  description:
                    "자사몰 개발, 데이터 트래킹, A/B 테스트 플랫폼과 Figma MCP 자동화 도구 개발.",
                  tag: "경력",
                },
                {
                  date: "2023.10 ~ 2024.03",
                  company: "그린컴퓨터아카데미",
                  role: "UI/UX 반응형 웹디자인 및 웹퍼블리셔 / 760시간 수료",
                  description:
                    "웹 표준과 반응형 UI, JavaScript 및 프론트엔드 프로젝트 학습.",
                  tag: "교육",
                },
                {
                  date: "2021.03 ~ 2023.06",
                  company: "대한민국 육군",
                  role: "공보정훈 / 홍보문화장교, 중위 만기전역",
                  description:
                    "장병 교육과 군 행사 기획 및 운영, 홍보 업무 담당. 군 인트라넷 UI 개선 공모전 참여.",
                  tag: "경력",
                },
                {
                  date: "2017.03 ~ 2021.02",
                  company: "경희대학교",
                  role: "글로벌커뮤니케이션학부 학사",
                  description: "GPA 4.02 / 4.5",
                  tag: "교육",
                },
              ].map((item) => (
                <article key={item.company} className="journey-row" data-reveal>
                  <div className="journey-date">
                    {item.date}
                    <span>{item.tag}</span>
                  </div>
                  <div>
                    <h3>{item.company}</h3>
                    <p className="journey-role">{item.role}</p>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="credentials" data-reveal>
              <span className="eyebrow">보유 자격</span>
              <div>
                <span>
                  SQLD <small>2026.12.04</small>
                </span>
                <span>
                  정보처리기사 <small>2026.09.11</small>
                </span>
                <span>
                  AWS Solutions Architect Associate <small>2026.02.12</small>
                </span>
                <span>
                  웹디자인기능사 <small>2024.04.09</small>
                </span>
                <span>
                  OPIc IH <small>2025.03.12</small>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="work-section section-pad" id="work">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">02 / 개발 경험</span>
              <h2>프로젝트</h2>
            </div>
            <p>프로젝트별로 맡은 역할과 문제를 해결한 과정을 정리했습니다.</p>
          </div>
          <div className="work-controls">
            <div
              className="filter-list"
              role="group"
              aria-label="프로젝트 분야"
            >
              {filters.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {categoryLabels[item]}
                  {item === "All work" && <sup>07</sup>}
                </button>
              ))}
            </div>
            <span className="work-count" aria-live="polite">
              {String(visibleProjects.length + (showPayTrace ? 1 : 0)).padStart(
                2,
                "0",
              )}{" "}
              개 프로젝트
            </span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article key={project.id} className="project-card" data-reveal>
                <button
                  type="button"
                  className="project-card-button"
                  onClick={() => openProject(project)}
                  aria-label={`${project.eyebrow} 프로젝트 상세 보기`}
                >
                  <div className="project-image-wrap">
                    <ProjectVisual project={project} />
                    <span className="card-view">
                      <Arrow diagonal />
                    </span>
                    <span
                      className={`card-category ${project.id === "solvps" ? "is-light" : ""}`}
                    >
                      {categoryLabels[project.category ?? ""]}
                    </span>
                  </div>
                  <div className="project-title-row">
                    <h3>
                      <span className="project-index">
                        {String(projects.indexOf(project) + 1).padStart(2, "0")}
                      </span>
                      {project.eyebrow}
                    </h3>
                    <span>{project.year}</span>
                  </div>
                  <p className="project-desc">
                    {caseStudies.find((item) => item.id === project.id)
                      ?.summary ?? project.shortDescription}
                  </p>
                  <div className="project-tags">
                    {project.tags?.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </button>
              </article>
            ))}
          </div>
          {showPayTrace && (
            <button
              type="button"
              className="archive-project"
              onClick={() => openProject(projects[6])}
            >
              <span className="eyebrow">07 / 추가 프로젝트</span>
              <strong>PayTrace</strong>
              <span>생활 지출 기반 신용 보조지표 MVP</span>
              <Arrow diagonal />
            </button>
          )}
        </section>
        <section className="about-section section-pad" id="about">
          <div className="about-intro" data-reveal>
            <div>
              <span className="eyebrow">03 / 나의 소개</span>
              <h2 className="about-title">소개</h2>
              <span className="about-name">
                우정인 <span>JUNGIN WOO</span>
              </span>
            </div>
            <div>
              <h3 className="about-statement">
                프론트엔드 개발과 서버 구현 경험
              </h3>
              <p>
                커머스 프론트엔드 개발로 시작해 금융 플랫폼의 거래 처리와 AI
                자동화로 개발 범위를 넓혀왔습니다. 화면에서 시작한 요청이
                서버에서 처리되고 데이터로 남는 과정을 함께 살핍니다.
              </p>
              <p>
                약 20개 자사몰과 광고주 쇼핑몰을 개발하며 고객 행동 데이터를
                바탕으로 화면을 개선했습니다. 이후 모의투자, 소수점 투자, 로그
                분석 프로젝트에서 실시간 데이터와 거래 인증을 다뤘습니다.
              </p>
            </div>
          </div>
          <div className="stack-heading">
            <span className="eyebrow">보유 기술</span>
            <span>문제에 맞는 기술을 선택합니다.</span>
          </div>
          <div className="stack-grid stack-evidence">
            {stackGroups.map((group) => (
              <article className="stack-card" key={group.title} data-reveal>
                <span className="stack-number">{group.number} /</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="contact-section section-pad" id="contact">
        <div className="contact-top">
          <span className="eyebrow">04 / 연락처</span>
        </div>
        <h2 className="contact-title">우정인</h2>
        <p className="contact-intro">
          개발 경험에 관해 궁금한 점은 이메일로 연락해 주세요.
        </p>
        <div className="contact-links">
          <div>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 JUNGIN WOO</span>
        </div>
        <div className="footer-return">
          <a href="#top" className="back-top">
            맨 위로
          </a>
        </div>
      </footer>
      <CaseStudy
        project={activeProject}
        onClose={closeProject}
        motion={motion}
      />
    </>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projects } from "./data/projects";
import { profile } from "./data/profile";
import {
  LanguageSwitch,
  type LanguageProps,
} from "./components/LanguageSwitch";
import { useLanguage } from "./hooks/useLanguage";
import { stackGroups, journey } from "./data/home";
import { galleries } from "./data/englishMedia";
import { getStory } from "./data/projectStories";
import { DetailedCaseBody, ProjectDemos } from "./components/DetailedCaseBody";
import { useHeroInteraction } from "./hooks/useHeroInteraction";
import type { Project } from "./types";

const imageDescriptions: Record<string, string> = {
  "imgs/aiops-dify-1.png":
    "오류 사전에 없는 로그를 분류하고 운영자 검토에 필요한 정보를 만드는 Dify 처리 순서",
  "imgs/aiops-dify-2.png":
    "최근 로그에서 반복 오류와 급증 패턴을 분석하는 Dify 처리 순서",
  "imgs/solmate-mobile.png":
    "체결된 모의투자 주문과 매매 이유를 함께 보여 주는 모바일 매매일지",
  "imgs/shared-worker-connection.svg":
    "여러 브라우저 탭이 SharedWorker를 통해 하나의 시세 연결을 공유하고 종목별로 시세를 전달받는 구조",
};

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
function category(value: string | undefined, en: boolean) {
  return en ? value : categoryLabels[value ?? ""];
}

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

function ProjectVisual({ project, en }: { project: Project; en: boolean }) {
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
          <span lang="en">DESIGN</span>
          <span lang="en">7 TOOLS</span>
          <span lang="en">CODE</span>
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
            <span>{en ? "BEFORE" : "개선 전"}</span>
            <div className="test-bar" />
            <strong>2.7%</strong>
          </div>
          <div>
            <span>{en ? "AFTER" : "개선 후"}</span>
            <div className="test-bar" />
            <strong>3.9%</strong>
          </div>
        </div>
        <span className="visual-caption">
          {en
            ? "Purchase conversion during store improvements"
            : "고객 데이터 기반 개선 과정의 전환율"}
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
          {en
            ? "Illustration of the study analysis workflow"
            : "학습 분석 흐름을 표현한 개념 코드"}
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
  language,
  choose,
}: LanguageProps & {
  project: Project | undefined;
  onClose: () => void;
  motion: boolean;
}) {
  const en = language === "en";
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!project || !element) return;
    const trigger = document.activeElement;
    element.showModal();
    element
      .querySelector<HTMLButtonElement>(".close-button")
      ?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
      if (
        trigger instanceof HTMLElement &&
        trigger !== document.body &&
        trigger.isConnected
      )
        trigger.focus({ preventScroll: true });
    };
  }, [project]);
  useEffect(() => {
    if (!motion)
      dialog.current
        ?.querySelectorAll("video")
        .forEach((video) => video.pause());
  }, [motion, project]);
  if (!project) return null;
  const story = getStory(project.id, language);
  const imageSlots = project.slots
    .filter((slot) => !slot.video)
    .map((slot, i) => {
      if (en) return { ...slot, ...galleries[project.id]?.[i] };
      return { ...slot, alt: slot.alt || imageDescriptions[slot.src ?? ""] };
    });
  const showUsageMetadata = Boolean(story.users);
  const metadata = [
    { label: en ? "Dates" : "개발 기간", value: story.period },
    { label: en ? "Team" : "팀 구성", value: story.team },
    { label: en ? "My role" : "본인 역할", value: story.role },
    { label: en ? "Audience" : "사용 대상", value: story.audience },
    { label: en ? "Context" : "수행 환경", value: story.status },
    { label: en ? "Technology" : "주요 기술", value: story.tags.join(", ") },
    ...(showUsageMetadata
      ? [
          { label: en ? "Launch" : "운영 기간과 상태", value: story.operation },
          { label: en ? "Scale" : "이용 규모", value: story.users },
        ]
      : []),
  ];
  return (
    <dialog
      ref={dialog}
      className="case-dialog"
      aria-labelledby="case-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="case-shell">
        <div className="case-toolbar">
          <span className="eyebrow">
            {en ? "Project details" : "프로젝트 상세"} / {project.year}
          </span>
          <LanguageSwitch language={language} choose={choose} />
          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label={en ? "Close project details" : "닫기, 프로젝트 상세"}
          >
            <span>{en ? "Close" : "닫기"}</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <header className="case-header">
          <span className="eyebrow">{category(project.category, en)}</span>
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
                key={slot.src}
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
        <ProjectDemos key={`demos-${project.id}`} project={story} en={en} />
        <DetailedCaseBody key={`body-${project.id}`} project={story} en={en} />
        <div className="case-bottom">
          <h3>{en ? "What I learned" : "배운 점"}</h3>
          <p>{story.learning}</p>
        </div>
      </div>
    </dialog>
  );
}

export default function App() {
  const { language, choose } = useLanguage();
  const en = language === "en";
  const menuButton = useRef<HTMLButtonElement>(null);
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
  const archiveProject = projects.find(({ id }) => id === "paytrace");
  const showPayTrace =
    archiveProject &&
    (filter === "All work" || filter === archiveProject.category);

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

  function openProject(project: Project, trigger: HTMLButtonElement) {
    trigger.focus({ preventScroll: true });
    setActiveId(project.id);
    window.location.hash = project.id;
  }
  function closeProject() {
    setActiveId(undefined);
    if (projects.some((project) => `#${project.id}` === window.location.hash))
      window.history.replaceState(null, "", "#work");
  }
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    const dismiss = () => setMenuOpen(false);
    function dismissOutside(event: Event) {
      if (
        event.target instanceof Element &&
        !event.target.closest("#mobile-menu, .site-header")
      )
        dismiss();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        dismiss();
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    desktop.addEventListener("change", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      desktop.removeEventListener("change", dismiss);
    };
  }, [menuOpen]);
  const navLinks = [
    ["experience", en ? "Experience" : "경력과 교육"],
    ["work", en ? "Projects" : "프로젝트"],
    ["about", en ? "About" : "소개"],
    ["contact", en ? "Contact" : "연락처"],
  ];
  return (
    <>
      <a href="#main" className="skip-link">
        {en ? "Skip to main content" : "본문으로 건너뛰기"}
      </a>
      <header className="site-header">
        <a
          href="#top"
          className="wordmark"
          onClick={() => setMenuOpen(false)}
          aria-label={
            en
              ? "wooji. Jungin Woo’s portfolio home"
              : "wooji. 우정인 포트폴리오 홈"
          }
        >
          wooji<span>.</span>
        </a>
        <nav
          className="desktop-nav"
          aria-label={en ? "Main navigation" : "주요 메뉴"}
        >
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
        <LanguageSwitch
          language={language}
          choose={choose}
          onOpen={() => setMenuOpen(false)}
        />
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-menu" : undefined}
        >
          {menuOpen ? (en ? "Close" : "닫기") : en ? "Menu" : "메뉴"}{" "}
          <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
        </button>
      </header>
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label={en ? "Mobile navigation" : "모바일 메뉴"}
        >
          {navLinks.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
              <Arrow diagonal />
            </a>
          ))}
        </nav>
      )}
      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" tabIndex={-1} ref={heroRef}>
          <div className="hero-topline">
            <span>
              {en ? "Jungin Woo" : "우정인"} <span className="muted">/</span>{" "}
              {en ? "Full-stack Developer" : "풀스택 개발자"}
            </span>
            <span>2026</span>
          </div>
          <div className="hero-main">
            <h1 className="hero-title">
              <span className="hero-line">
                <span>
                  {en ? "I analyze user behavior" : "사용자 행동을 분석하고,"}
                </span>
              </span>
              <span className="hero-line hero-line-accent">
                <span>{en ? "and build web apps" : "화면부터 서버까지"}</span>
              </span>
              <span className="hero-line">
                <span>
                  {en ? "from front end to back end." : "개발합니다."}
                </span>
              </span>
            </h1>
          </div>
          <div className="hero-intro">
            <p>
              {en ? (
                <>
                  I’m <strong>Jungin Woo</strong>, a full-stack developer.
                  <br />
                  I’ve built online stores and financial apps.
                </>
              ) : (
                <>
                  쇼핑몰과 금융 서비스를 개발한
                  <br />
                  풀스택 개발자 <strong>우정인</strong>입니다.
                </>
              )}
            </p>
            <div className="hero-actions">
              <a href="#work" className="pill-button primary-button">
                {en ? "View projects" : "프로젝트 보기"}
              </a>
              <a
                href={profile.github}
                className="pill-button primary-button"
                target="_blank"
                rel="noreferrer"
              >
                {en ? "View GitHub" : "GitHub 보기"}
                <span className="sr-only">
                  {en ? " (opens in a new tab)" : " (새 탭에서 열림)"}
                </span>
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>
              {en
                ? "Front end / Back end / AI & automation"
                : "화면 개발 / 서버 개발 / AI와 자동화"}
            </span>
            <button
              type="button"
              className="motion-toggle"
              onClick={() => setMotion(!motion)}
              aria-pressed={motion}
            >
              <span className="motion-indicator" aria-hidden="true" />{" "}
              {en ? "Motion" : "모션"}{" "}
              <span aria-hidden="true">
                {motion ? (en ? "on" : "켜짐") : en ? "off" : "꺼짐"}
              </span>
            </button>
          </div>
        </section>
        <section
          className="journey-section section-pad"
          id="experience"
          tabIndex={-1}
        >
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">
                {en ? "01 / Background" : "01 / 걸어온 길"}
              </span>
              <h2>{en ? "Experience and education" : "경력과 교육"}</h2>
            </div>
            <p>
              {en ? (
                <>
                  From online stores to
                  <br />
                  financial transactions
                </>
              ) : (
                <>
                  쇼핑몰 화면 개발부터
                  <br />
                  금융 서비스의 거래 처리까지
                </>
              )}
            </p>
          </div>
          <div className="journey-content">
            <div className="journey-list">
              {journey.map(({ date, tag, [language]: item }) => (
                <article key={date} className="journey-row" data-reveal>
                  <div className="journey-date">
                    {date}
                    <span>
                      {tag === "work"
                        ? en
                          ? "Work"
                          : "경력"
                        : en
                          ? "Education"
                          : "교육"}
                    </span>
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
              <span className="eyebrow">
                {en ? "Credentials" : "보유 자격"}
              </span>
              <div>
                <span>
                  {en ? "Structured Query Language Developer (SQLD)" : "SQLD"}{" "}
                  <small>2026.12.04</small>
                </span>
                <span>
                  {en ? "Engineer Information Processing" : "정보처리기사"}{" "}
                  <small>2026.09.11</small>
                </span>
                <span lang="en">
                  AWS Certified Solutions Architect - Associate{" "}
                  <small>2026.02.12</small>
                </span>
                <span>
                  {en ? "Craftsman Web Design" : "웹디자인기능사"}{" "}
                  <small>2024.04.09</small>
                </span>
                <span>
                  {en ? "OPIc Intermediate High" : "OPIc IH"}{" "}
                  <small>2025.03.12</small>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="work-section section-pad" id="work" tabIndex={-1}>
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">
                {en ? "02 / Selected work" : "02 / 개발 경험"}
              </span>
              <h2>{en ? "Projects" : "프로젝트"}</h2>
            </div>
            <p>
              {en
                ? "My role in each project and how I worked through technical problems."
                : "프로젝트별로 맡은 역할과 문제를 해결한 과정을 정리했습니다."}
            </p>
          </div>
          <div className="work-controls">
            <div
              className="filter-list"
              role="group"
              aria-label={en ? "Project category" : "프로젝트 분야"}
            >
              {filters.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {category(item, en)}
                  {item === "All work" && <sup aria-hidden="true">07</sup>}
                </button>
              ))}
            </div>
            <span className="work-count" aria-live="polite">
              {String(visibleProjects.length + (showPayTrace ? 1 : 0)).padStart(
                2,
                "0",
              )}{" "}
              {en ? "projects" : "개 프로젝트"}
            </span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article key={project.id} className="project-card" data-reveal>
                <div className="project-image-wrap">
                  <ProjectVisual project={project} en={en} />
                  <span className="card-view">
                    <Arrow diagonal />
                  </span>
                  <span
                    className={`card-category ${project.id === "solvps" ? "is-light" : ""}`}
                  >
                    {category(project.category, en)}
                  </span>
                </div>
                <div className="project-title-row">
                  <h3>
                    <span className="project-index">
                      {String(projects.indexOf(project) + 1).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      className="project-card-button"
                      aria-describedby={`${project.id}-overview`}
                      aria-haspopup="dialog"
                      onClick={(event) =>
                        openProject(project, event.currentTarget)
                      }
                    >
                      {project.eyebrow}
                      <span className="sr-only">
                        {en ? " project details" : " 프로젝트 상세 보기"}
                      </span>
                    </button>
                  </h3>
                  <span>{project.year}</span>
                </div>
                <p className="project-desc" id={`${project.id}-overview`}>
                  {getStory(project.id, language).summary}
                  {project.id === "elo" && (
                    <span className="sr-only">
                      {en
                        ? " Purchase conversion rose from 2.7% to 3.9% during the team’s store updates."
                        : " 팀의 쇼핑몰 화면 개선 전후 구매 전환율은 2.7%에서 3.9%로 높아졌습니다."}
                    </span>
                  )}
                </p>
                <div className="project-tags" lang="en">
                  {project.tags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          {showPayTrace && (
            <button
              type="button"
              className="archive-project"
              aria-haspopup="dialog"
              onClick={(event) =>
                openProject(archiveProject, event.currentTarget)
              }
            >
              <span className="eyebrow">
                {en ? "07 / Additional project" : "07 / 추가 프로젝트"}
              </span>
              <strong>PayTrace</strong>
              <span>
                {en
                  ? "An expense report prototype for credit assessment"
                  : "생활 지출 기반 신용 보조지표 MVP"}
              </span>
              <Arrow diagonal />
            </button>
          )}
        </section>
        <section className="about-section section-pad" id="about" tabIndex={-1}>
          <div className="about-intro" data-reveal>
            <div>
              <span className="eyebrow">
                {en ? "03 / Profile" : "03 / 나의 소개"}
              </span>
              <h2 className="about-title">{en ? "About me" : "소개"}</h2>
              <span className="about-name">
                {en ? (
                  "Jungin Woo"
                ) : (
                  <>
                    우정인 <span lang="en">JUNGIN WOO</span>
                  </>
                )}
              </span>
            </div>
            <div>
              <h3 className="about-statement">
                {en
                  ? "Building online stores and financial services"
                  : "쇼핑몰과 금융 서비스 개발 경험"}
              </h3>
              <p>
                {en ? (
                  "At Echo Marketing, I built storefronts for about 20 online stores. I also tracked which layouts shoppers saw when adding items to their carts or completing a purchase."
                ) : (
                  <>
                    에코마케팅에서 자사몰과 광고주 쇼핑몰 약 20곳의 화면을
                    개발했습니다. 방문자가 어떤 화면에서 상품을 장바구니에 담고
                    구매했는지 기록하는 기능도 만들었습니다.
                  </>
                )}
              </p>
              <p>
                {en ? (
                  "At Shinhan Securities’ Pro Digital Academy, my team built a stock trading simulator. I also built the order screen and transaction authentication API for a fractional investing app. I later developed a log analysis tool during my internship at Shinhan Securities."
                ) : (
                  <>
                    신한투자증권 프로디지털아카데미에서 팀원들과 모의투자
                    서비스를 만들고 소수점 투자 서비스의 주문 화면과 거래 인증
                    API를 개발했습니다. 이후 신한투자증권 인턴으로 운영 로그
                    분석 도구를 만들었습니다.
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="stack-heading">
            <span className="eyebrow">
              {en ? "Technical skills" : "보유 기술"}
            </span>
            <span>
              {en ? "How I use these tools" : "문제에 맞는 기술을 선택합니다."}
            </span>
          </div>
          <div className="stack-grid stack-evidence">
            {stackGroups.map((group) => (
              <article className="stack-card" key={group.title} data-reveal>
                <span className="stack-number">{group.number} /</span>
                <h3 lang="en">{group.title}</h3>
                <p>{group.description[language]}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer
        className="contact-section section-pad"
        id="contact"
        tabIndex={-1}
      >
        <div className="contact-top">
          <span className="eyebrow">{en ? "04 / Contact" : "04 / 연락처"}</span>
        </div>
        <h2 className="contact-title">{en ? "Jungin Woo" : "우정인"}</h2>
        <p className="contact-intro">
          {en
            ? "Email me if you’d like to discuss my work."
            : "개발 경험에 관해 궁금한 점은 이메일로 연락해 주세요."}
        </p>
        <div className="contact-links">
          <div>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
        <div className="footer-bottom" lang="en">
          <span>© 2026 JUNGIN WOO</span>
        </div>
        <div className="footer-return">
          <a href="#top" className="back-top">
            {en ? "Back to top" : "맨 위로"}
          </a>
        </div>
      </footer>
      <CaseStudy
        language={language}
        choose={choose}
        project={activeProject}
        onClose={closeProject}
        motion={motion}
      />
    </>
  );
}

import { useId, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Language } from "../hooks/useLanguage";

export interface LanguageProps {
  language: Language;
  choose: (language: Language) => void;
}

const languages = [
  { code: "ko", name: "한국어" },
  { code: "en", name: "English" },
] as const;

export function LanguageSwitch({
  language,
  choose,
  onOpen,
}: LanguageProps & { onOpen?: () => void }) {
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const startAt = useRef(0);

  function show(index = 0) {
    onOpen?.();
    startAt.current = index;
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useLayoutEffect(() => {
    if (!open) return;
    items.current[startAt.current]?.focus({ preventScroll: true });

    function dismissOutside(event: Event) {
      // WebKit briefly focuses the enclosing dialog before a button click.
      if (
        event.type === "focusin" &&
        event.target === root.current?.closest("dialog")
      ) {
        return;
      }
      if (
        event.target instanceof Node &&
        !root.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [open]);

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const { key } = event;
    const last = languages.length - 1;
    if (!open) {
      if (key === "ArrowUp" || key === "ArrowDown") {
        event.preventDefault();
        show(key === "ArrowUp" ? last : 0);
      }
      return;
    }
    if (key === "Escape" || key === "Tab") {
      // Let Tab move on, but keep Escape from closing the project dialog.
      if (key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
      close();
      return;
    }
    const index = items.current.findIndex(
      (item) => item === document.activeElement,
    );
    let next: number;
    switch (key) {
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowUp":
        next = index <= 0 ? last : index - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    items.current[next]?.focus();
  }

  return (
    <div className="language-switch" ref={root} onKeyDown={handleKey}>
      <button
        type="button"
        className="language-trigger"
        ref={trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-describedby={menuId + "-status"}
        onClick={() => (open ? close() : show())}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" />
          <ellipse cx="12" cy="12" rx="4.1" ry="9.5" />
          <path d="M2.5 12h19" />
        </svg>
        <span lang="en">Language</span>
        <svg
          className="language-chevron"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 6 8 10.5 12.5 6" />
        </svg>
      </button>
      <div
        role="menu"
        id={menuId}
        hidden={!open}
        className="language-options"
        aria-label={language === "en" ? "Choose language" : "언어 선택"}
      >
        {languages.map(({ code, name }, index) => (
          <button
            type="button"
            role="menuitemradio"
            key={code}
            ref={(item) => {
              items.current[index] = item;
            }}
            lang={code}
            tabIndex={-1}
            aria-checked={language === code}
            onClick={() => {
              choose(code);
              close();
            }}
          >
            {name}
            {language === code && (
              <svg
                width="17"
                height="17"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m4 10 4 4 8-8" />
              </svg>
            )}
          </button>
        ))}
      </div>
      <span id={menuId + "-status"} className="sr-only" role="status">
        {language === "en"
          ? "Current language is English."
          : "현재 언어는 한국어입니다."}
      </span>
    </div>
  );
}

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router";

import { ContactDialog, MAIL, openContact } from "./ContactDialog";

export { MAIL, openContact };
export const MAILTO = `mailto:${MAIL}?subject=${encodeURIComponent("[수사24] 도입·협업 문의")}`;

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="dreamworms"
      className={`inline-block bg-current ${className}`}
      style={{
        aspectRatio: "127.4 / 16.1",
        WebkitMask: "url(/img/dreamworms.svg) center / contain no-repeat",
        mask: "url(/img/dreamworms.svg) center / contain no-repeat",
      }}
    />
  );
}

/* 밝은 회색 폰 프레임. 화면 이미지는 원래 비율 그대로 보여 준다(잘림 없음). */
export function Phone({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      {/* 테두리 둥글기는 폰 폭에 비례 (작은 폰에서 과하게 둥글지 않게) */}
      <div className="rounded-[min(9cqw,2rem)] bg-[#e9ecef] p-[min(2cqw,6px)] ring-1 ring-black/5 shadow-[0_30px_60px_-28px_rgba(10,20,40,0.35)]">
        <img src={src} alt={alt} className="block h-auto w-full rounded-[min(7.4cqw,1.7rem)] bg-white" loading={eager ? "eager" : "lazy"} />
      </div>
    </div>
  );
}

export function Heading({ label, children, sub }: { label: string; children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="reveal prose-ko mx-auto max-w-[46rem] text-center">
      <p className="text-[15px] font-medium text-blue md:text-[16px]">{label}</p>
      <h2 className="mt-4 text-[28px] font-bold leading-[1.45] tracking-[-0.025em] text-[#333d4b] sm:text-[36px] lg:text-[44px]">{children}</h2>
      {sub && <p className="mt-5 text-[16px] leading-[1.75] text-ink-3 md:text-[18px]">{sub}</p>}
    </div>
  );
}

/* 도입 문의 링크: 누르면 문의 창이 뜬다 (스크립트가 없으면 메일 앱으로) */
export const contactClick = (e: { preventDefault: () => void }) => {
  e.preventDefault();
  openContact();
};

export function Header() {
  const onFeatures = useLocation().pathname.startsWith("/features");
  return (
    <header className="s24-header fixed inset-x-0 top-0 z-40 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link to="/" viewTransition className="text-ink" aria-label="dreamworms 홈">
          <Logo className="h-[15px] md:h-[16px]" />
        </Link>
        <nav className="flex items-center gap-1">
          {/* 기능 소개 페이지에서는 같은 자리 버튼이 [홈]으로 바뀐다 */}
          <Link
            to={onFeatures ? "/" : "/features"}
            viewTransition
            className="s24-navswap inline-flex min-w-[4.5rem] justify-center rounded-lg px-3 py-2 text-[15px] font-medium text-ink-2 transition hover:bg-ground-2 hover:text-ink active:scale-[0.96]"
          >
            <span key={onFeatures ? "home" : "features"} className="s24-navlabel">{onFeatures ? "홈" : "기능 소개"}</span>
          </Link>
          <a href={MAILTO} onClick={contactClick} className="rounded-lg bg-ink px-4 py-2 text-[14px] font-semibold text-white transition hover:bg-[#333d4b] active:scale-[0.96]">
            도입 문의
          </a>
        </nav>
      </div>
      <ContactDialog />
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <Logo className="h-[15px] text-ink" />
          <p className="mt-3 text-[14px] text-ink-3">Break the Frame, Refine our own Dreams</p>
        </div>
        <div className="text-[14px] text-ink-3 md:text-right">
          <a href={`mailto:${MAIL}`} className="text-ink-2 hover:text-blue">{MAIL}</a>
          <p className="mt-2">© Dreamworms. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

/* 한글을 자모 단위로 치는 타이핑 효과 (ㅈ → 자 → 자, ㄹ → 료 ...) */
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
function stagesOf(ch: string): string[] {
  const c = ch.charCodeAt(0) - 0xac00;
  if (c < 0 || c > 11171) return [ch];
  const jong = c % 28;
  const base = String.fromCharCode(0xac00 + c - jong);
  const out = [CHO[Math.floor(c / 588)], base];
  if (jong) out.push(ch);
  return out;
}

export function Typewriter({ lines, className = "", speed = 48, delay = 400 }: { lines: ReactNode[] | string[]; className?: string; speed?: number; delay?: number }) {
  const text = (lines as string[]).join("\n");
  const frames = useMemo(() => {
    const f: string[] = [""];
    let done = "";
    for (const ch of text) {
      for (const st of stagesOf(ch)) f.push(done + st);
      done += ch;
    }
    return f;
  }, [text]);
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [i, setI] = useState(reduce ? frames.length - 1 : 0);
  useEffect(() => {
    if (i >= frames.length - 1) return;
    const t = setTimeout(() => setI((n) => n + 1), i === 0 ? delay : frames[i + 1].endsWith("\n") ? speed * 6 : speed);
    return () => clearTimeout(t);
  }, [i, frames, speed, delay]);
  const typed = frames[i].split("\n");
  const finished = i >= frames.length - 1;
  return (
    <span className={`grid ${className}`}>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {(lines as string[]).map((l, k) => <span key={k} className="block">{l}</span>)}
      </span>
      <span aria-hidden className="col-start-1 row-start-1">
        {typed.map((l, k) => (
          <span key={k} className="block">
            {l}
            {k === typed.length - 1 && <span className={`s24-type-caret ${finished ? "is-done" : ""}`} />}
          </span>
        ))}
      </span>
    </span>
  );
}

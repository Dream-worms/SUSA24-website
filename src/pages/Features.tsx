import { useLayoutEffect, useRef } from "react";
import { Footer, Header } from "../components/site";
import html from "../features/orig.html?raw";
import "../features/orig.css";

/*
  기능 소개: 사용자의 기존 사이트(dreamworms-susa24.figma.site)를 그대로 옮긴 페이지.
  src/features/orig.html·orig.css 는 원본의 데스크톱(1280+)·태블릿(800~1279)·모바일(~799) 화면을 그대로 떠 온 것이라 손대지 말 것.
  뺀 것: 원본 헤더·푸터(사이트 공용 것으로 대체), "꼭 필요했던 서비스" 띠·부스/형사 사진·김OO 형사 인용(홈으로 옮김).
*/
export default function Features() {
  const box = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    box.current?.querySelectorAll<HTMLElement>('[data-sec]:not([data-sec="0"]) > *').forEach((n) => {
      if (!n.querySelector("[data-ap]")) n.classList.add("reveal");
    });
    // 원본처럼 "피의자 추적에 속도를 더하다"를 한 글자씩 타이핑
    const timers: number[] = [];
    box.current?.querySelectorAll<HTMLElement>(".code-behavior-wrapper p").forEach((p) => {
      const chars = [...p.children] as HTMLElement[];
      const caret = document.createElement("span");
      caret.className = "s24o-caret";
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        p.append(caret);
        return;
      }
      chars.forEach((c) => (c.style.visibility = "hidden"));
      p.prepend(caret);
      chars.forEach((c, i) =>
        timers.push(window.setTimeout(() => {
          c.style.visibility = "";
          c.after(caret);
        }, 600 + i * 110)),
      );
    });
    return () => {
      timers.forEach(clearTimeout);
      box.current?.querySelectorAll(".s24o-caret").forEach((c) => c.remove());
    };
  }, []);

  return (
    <div className="min-h-dvh bg-white font-body text-ink antialiased">
      <Header />
      <main className="pt-16" ref={box}>
        <div className="s24-orig overflow-x-hidden" dangerouslySetInnerHTML={{ __html: html }} />
      </main>
      <Footer />
    </div>
  );
}

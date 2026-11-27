import { useLayoutEffect, useRef } from "react";
import { Footer, Header, Phone } from "../components/site";
import html from "../features/orig.html?raw";
import brandHtml from "../features/brand.html?raw";
import "../features/orig.css";

/*
  기능 소개: 사용자의 기존 사이트(dreamworms-susa24.figma.site)를 그대로 옮긴 페이지.
  src/features/orig.html·orig.css 는 원본의 데스크톱(1280+)·태블릿(800~1279)·모바일(~799) 화면을 그대로 떠 온 것이라 손대지 말 것.
  뺀 것: 원본 헤더·푸터(사이트 공용 것으로 대체), "꼭 필요했던 서비스" 띠·부스/형사 사진·김OO 형사 인용(사용자 요청으로 삭제).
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
        {/* 11/25 요청: CCTV 아래에 PCI 기능 추가 (원본 CCTV 영역과 같은 폭·글꼴) */}
        <section className="mx-auto max-w-[700px] px-6 pb-36 pt-8 md:px-0 md:pb-56 md:pt-16">
          <div className="reveal flex justify-center gap-4 rounded-[20px] bg-[#f2f4f6] px-6 py-10 sm:gap-6 md:py-14">
            <Phone src="/fs/u1127-pci-map.webp" alt="지도에 내 PCI와 기지국 위치, 날짜별 기지국 기록이 표시된 화면" className="w-[44%] max-w-[230px]" />
            <Phone src="/fs/u1127-pci-list.webp" alt="전체·중복 PCI·내 PCI·피의자 PCI로 나뉜 PCI 기록 목록 화면" className="w-[44%] max-w-[230px]" />
          </div>
          <div className="reveal prose-ko mt-10 md:mt-14">
            <h4 className="text-[24px] font-bold leading-[1.2] text-[#39495c] md:text-[36px]">현장 PCI·GPS 기록과 추적대상 PCI 대조</h4>
            <p className="mt-4 text-[14px] font-medium leading-[1.45] text-[rgba(115,115,115,0.55)] md:mt-6 md:text-[20px]">
              현장에서 조회한 개인 모바일 PCI를 GPS 위치와 함께 기록하고, 추적대상 PCI와 대조해 거점 후보 지역을 기지국 주소 반경보다 구체적으로 좁혀줍니다.
            </p>
          </div>
          <dl className="reveal-stagger prose-ko mt-10 grid gap-6 md:mt-14 md:grid-cols-3 md:gap-5">
            {[
              ["현장 대조", "내 PCI와 추적대상 PCI를 비교하고, 같은 통신사의 관련 기지국 정보를 지도로 확인합니다."],
              ["조회·기록", "현장 PCI를 GPS 위치와 함께 저장하고, 조회 상태와 수집 실패 여부를 확인합니다."],
              ["탐색", "전체·중복·내 PCI·추적대상 PCI 기록을 구분해서 조회하고, 검색과 기지국별 타임라인으로 필요한 기록을 확인합니다."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[16px] bg-[#f7f8fa] p-6">
                <dt className="text-[17px] font-bold text-[#39495c] md:text-[18px]">{t}</dt>
                <dd className="mt-2 text-[14px] font-medium leading-[1.6] text-[rgba(115,115,115,0.75)] md:text-[15px]">{d}</dd>
              </div>
            ))}
          </dl>
        </section>
        {/* 원본 맨 끝의 아이콘·모티프 화면 */}
        <div className="s24-orig s24-brand overflow-x-hidden bg-black" dangerouslySetInnerHTML={{ __html: brandHtml }} />
      </main>
      <Footer />
    </div>
  );
}

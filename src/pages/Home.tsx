import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { Footer, Header, Heading, MAILTO, Phone, Typewriter, contactClick } from "../components/site";


/* ------------------------------------------------------------------ 히어로: 파란 면 + 손에 든 수사24 */

function Hero() {
  return (
    <section id="top" className="px-3 pt-16 md:px-4">
      <div
        className="relative isolate overflow-hidden rounded-[28px] bg-ground-2 text-ink md:rounded-[36px]"
      >
        <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-[1200px] md:grid-cols-[1fr_1.05fr] md:items-center">
          <div className="prose-ko relative z-10 px-7 pt-16 md:px-10 md:py-24 lg:px-14">
            <img src="/img/susa24-mark.webp" alt="" className="s24-rise h-16 w-16 rounded-[18px] bg-white object-contain p-0.5 shadow-[0_10px_30px_-12px_rgba(0,27,55,0.25)] md:h-[72px] md:w-[72px]" />
            <h1 className="mt-8 text-[34px] font-bold leading-[1.42] tracking-[-0.03em] text-[#333d4b] sm:text-[44px] md:text-[40px] lg:text-[54px]">
              <Typewriter lines={["자료 정리부터", "현장 확인까지,", "추적수사를 하나로"]} delay={500} />
            </h1>
            <p className="s24-rise mt-6 text-[16px] text-ink-3 [animation-delay:400ms] md:text-[18px]">AI 기반 지리적 프로파일링, 수사24</p>
            <div className="s24-rise mt-10 flex flex-wrap gap-3 [animation-delay:500ms]">
              <a href={MAILTO} onClick={contactClick} className="inline-flex items-center gap-1.5 s24-press rounded-2xl bg-blue px-6 py-3.5 text-[16px] font-semibold text-white hover:bg-[#1b64da]">
                도입·협업 문의 <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden />
              </a>
              <Link to="/features" viewTransition className="inline-flex items-center gap-1 s24-press rounded-2xl bg-white px-6 py-3.5 text-[16px] font-semibold text-ink-2 hover:bg-[#e8ebee]">
                기능 살펴보기 <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden className="rotate-45" />
              </Link>
            </div>
          </div>

          <div className="flex items-end justify-end pl-4 pt-10 md:self-end md:pl-0 md:pt-16">
            <img
              src="/img/hero-hand.webp"
              alt="손에 든 휴대폰 속 수사24 지도 화면"
              className="s24-rise -mb-[18%] -mr-[8%] block h-auto w-[104%] max-w-[600px] shrink-0 [animation-delay:300ms] md:max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 1. 자료 정리 */

function BeforeAfter() {
  return (
    <div className="s24-grow mt-16 grid overflow-hidden rounded-[32px] md:mt-24 md:grid-cols-2 md:rounded-[40px]">
      <figure className="relative flex flex-col items-center bg-[#eef0f3] px-6 pt-12 md:pt-16">
        <figcaption className="prose-ko text-center">
          <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-3">기존</span>
          <p className="mt-4 text-[18px] font-bold tracking-[-0.02em] text-ink-2 md:text-[22px]">문자 속에 흩어진 위치추적자료</p>
        </figcaption>
        <div className="mt-10 w-[200px] pb-12 md:w-[260px] md:pb-16">
          <img src="/img/asis-sms.webp" alt="발신기지국 정보가 문자로 길게 쌓여 있는 화면" className="w-full" loading="lazy" />
        </div>
      </figure>
      <figure className="relative flex flex-col items-center bg-blue px-6 pt-12 md:pt-16">
        <figcaption className="prose-ko text-center">
          <span className="rounded-full bg-white/20 px-3.5 py-1.5 text-[13px] font-semibold text-white">수사24</span>
          <p className="mt-4 text-[18px] font-bold tracking-[-0.02em] text-white md:text-[22px]">바로 지도 위에, 시간순으로</p>
        </figcaption>
        <div className="mt-10 w-[200px] pb-12 md:w-[260px] md:pb-16">
          <img src="/img/tobe-map.webp" alt="수사24 지도 위에 기지국 위치와 날짜별 타임라인이 표시된 화면" className="w-full" loading="lazy" />
        </div>
      </figure>
    </div>
  );
}

const steps = [
  { t: "필요한 정보 추출", d: "문서를 찍으면 위치정보만 골라내요", src: "/img/s-ocr-result.webp", alt: "문서에서 추출한 위치정보 목록 화면" },
  { t: "시계열 데이터 통합", d: "서로 다른 기록을 시간순으로", src: "/img/s-timeline.webp", alt: "날짜별 기지국 위치 타임라인 화면" },
  { t: "지도 위 정보 연결", d: "장소와 활동 흐름을 한눈에", src: "/img/s-map-1km.webp", alt: "기지국 반경이 표시된 지도 화면" },
];

function DataProcessing() {
  return (
    <section id="features" className="scroll-mt-16 py-28 md:py-44">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Heading label="자료 정리" sub="반복 입력과 자료 정리에 쓰이던 시간을 줄여요.">
          문자·문서 속 정보를,
          <br />
          바로 분석할 수 있는 데이터로
        </Heading>
        <BeforeAfter />
      </div>

      <ol className="reveal-stagger mt-6 mx-auto grid max-w-[1200px] gap-10 px-5 pt-2 sm:grid-cols-3 sm:gap-4 md:gap-5 md:px-8">
        {steps.map((s) => (
          <li key={s.t}>
            <div className="s24-lift flex justify-center overflow-hidden rounded-[28px] bg-ground-2 px-6 py-10 sm:px-4 sm:py-8 md:px-6 md:py-10">
              <Phone src={s.src} alt={s.alt} className="s24-zoom w-[56%] max-w-[220px] sm:w-[78%] md:w-[64%]" />
            </div>
            <h3 className="mt-6 text-[19px] font-bold tracking-[-0.02em] text-[#333d4b] md:text-[21px]">{s.t}</h3>
            <p className="mt-2 text-[16px] text-ink-3 md:text-[17px]">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ 2. 거점 후보 검토 */

const tabs = [
  {
    t: "주요 장소·시간대",
    d: "주요 관측 기지국을 비교하고, 반복 시간대와 패턴 변화를 확인해요.",
    shots: [
      { src: "/img/s-chart.webp", alt: "기지국별 체류 시간대 그래프 화면" },
      { src: "/img/s-map-05km.webp", alt: "기지국 반경 0.5km 지도 화면" },
    ],
  },
  {
    t: "시공간 대조",
    d: "거래·숙박 등 추가 자료와 위치추적 기록의 시간과 장소를 대조해요.",
    shots: [
      { src: "/img/s-pins.webp", alt: "발신기지국 반경 안에 저장된 핀 목록 화면" },
      { src: "/img/s-pin-info.webp", alt: "지도에 추가한 핀의 기본 정보 화면" },
    ],
  },
  {
    t: "분석 근거",
    d: "AI 요약과 관련 기록을 함께 보며 후보 장소와 확인 우선순위를 검토해요.",
    shots: [
      { src: "/img/s-top3.webp", alt: "체류시간 상위 3곳 AI 요약 화면" },
      { src: "/img/app-ai-detail.webp", alt: "AI 요약 자세히 보기: 날짜별 도착 시각과 체류 시간" },
    ],
  },
];

function Analysis() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  const move = (n: number) => {
    setActive(n);
    document.getElementById(`tab-${n}`)?.focus();
  };
  return (
    <section className="bg-ground-2 py-28 md:py-44">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Heading label="거점 후보 검토">
          거점 후보와 활동 시간대,
          <br />
          판단의 근거까지 함께
        </Heading>

        <div className="mt-14 flex justify-center md:mt-20">
          <div role="tablist" aria-label="분석 기능" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-[#e5e8eb] p-1.5 [scrollbar-width:none]">
            {tabs.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.t}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={on}
                  aria-controls="analysis-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") { e.preventDefault(); move((i + 1) % tabs.length); }
                    if (e.key === "ArrowLeft") { e.preventDefault(); move((i + tabs.length - 1) % tabs.length); }
                  }}
                  className={`whitespace-nowrap rounded-xl px-4 py-2.5 s24-press text-[15px] font-semibold md:px-6 md:py-3 md:text-[16px] ${on ? "bg-white text-ink shadow-sm" : "text-ink-3 hover:text-ink-2"}`}
                >
                  {t.t}
                </button>
              );
            })}
          </div>
        </div>
        <p className="prose-ko mx-auto mt-6 max-w-[30rem] text-center text-[16px] leading-[1.7] text-ink-2 md:text-[18px]">{tab.d}</p>

        <div
          id="analysis-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="s24-grow relative mt-12 overflow-hidden rounded-[32px] bg-white md:mt-14 md:rounded-[40px]"
        >
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: "linear-gradient(180deg, rgba(249,250,251,0), #f9fafb)" }} />
          <div key={active} className="s24-tabpanel relative flex items-start justify-center gap-4 px-6 py-12 sm:gap-8 md:py-16">
            {tab.shots.map((s, i) => (
              <Phone key={s.src} src={s.src} alt={s.alt} className={`w-[42%] max-w-[260px] shrink-0 ${i === 1 ? "mt-8 md:mt-14" : ""}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 3. 현장 확인 */

const field = [
  { t: "이동 중에도 바로 확인", d: "지도와 타임라인을 오가며 장소와 시간대 확인", src: "/img/s-cases.webp", alt: "사건 목록 화면" },
  { t: "확인할 구역 구체화", d: "선택한 영역의 공공 CCTV 위치·관리정보 조회", src: "/img/s-cctv-area.webp", alt: "지도에서 확인할 수사 영역을 선택하는 화면" },
  { t: "현장 관측으로 대조", d: "PCI 관측 정보로 거점 후보 지역 검토", src: "/img/s-cctv-result.webp", alt: "선택한 영역의 CCTV 통합 조회 결과 화면" },
];

function Fieldwork() {
  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Heading label="현장 확인" sub="공공 CCTV 조회부터 PCI 대조, 현장 기록까지 이어져요.">
          현장에서 필요한 확인,
          <br />
          손안의 수사24로
        </Heading>
      </div>

      <ul className="reveal-stagger mt-16 mx-auto grid max-w-[1200px] gap-10 px-5 pt-2 sm:grid-cols-3 sm:gap-4 md:mt-24 md:gap-5 md:px-8">
        {field.map((f) => (
          <li key={f.t}>
            <div className="s24-lift flex justify-center overflow-hidden rounded-[28px] bg-ground-2 px-6 py-10 sm:px-4 sm:py-8 md:px-6 md:py-10">
              <Phone src={f.src} alt={f.alt} className="s24-zoom w-[56%] max-w-[220px] sm:w-[78%] md:w-[64%]" />
            </div>
            <h3 className="mt-6 text-[19px] font-bold tracking-[-0.02em] text-[#333d4b] md:text-[21px]">{f.t}</h3>
            <p className="prose-ko mt-2 text-[16px] text-ink-3 md:text-[17px]">{f.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ 현장의 목소리 (사용성 테스트) */

function Voices() {
  return (
    <section>
      {/* 꼭 필요했던 서비스 (기존 사이트에서 옮김) */}
      <div className="relative isolate flex h-[200px] items-center justify-center overflow-hidden bg-[#0d1b33] md:h-[300px]">
        <img src="/img/o/band.webp" alt="" className="s24-parallax absolute inset-x-0 -top-[40px] -z-10 h-[calc(100%+80px)] w-full object-cover" loading="lazy" />
        <h2 className="reveal text-[26px] font-bold tracking-[-0.025em] text-white md:text-[36px]">꼭 필요했던 서비스</h2>
      </div>

      <div className="mx-auto max-w-[1200px] px-5 py-28 md:px-8 md:py-40">
        <div className="mx-auto grid max-w-[900px] gap-8 sm:grid-cols-[1fr_0.85fr] md:gap-12">
          <div className="reveal">
            <img src="/img/o/booth.webp" alt="수사24 전시 부스" className="block h-auto w-full rounded-[24px]" style={{ aspectRatio: "1330 / 2364" }} loading="lazy" />
            <p className="mt-10 text-[30px] font-bold leading-[1.45] tracking-[-0.03em] text-[#333d4b] md:text-[38px]">
              수사
              <br />
              <span className="text-[#b0b8c1]">
                위치추적부터
                <br />
                잠복 후 검거까지
              </span>
            </p>
          </div>
          <div className="reveal sm:pt-24">
            <img src="/img/o/detective.webp" alt="휴대폰으로 수사24를 써 보는 형사" className="block h-auto w-full rounded-[24px]" style={{ aspectRatio: "16 / 9" }} loading="lazy" />
            <p className="prose-ko mt-8 text-[16px] leading-[1.8] text-ink-3 md:text-[17px]">
              수사24는 많은 시간과 인력이 소요되는 수사 업무의 부담을 줄이고, 추적 수사에 특화된 지도 기반 시스템과 AI 솔루션을 통해 경찰의 업무 효율과 수사 역량을 강화합니다.
            </p>
          </div>
        </div>

        <ul className="reveal-stagger mx-auto mt-24 grid max-w-[900px] gap-4 md:mt-32 md:grid-cols-2">
          {[
            { who: "김OO 형사", org: "경O 경찰청 소속", q: "지도 위에서 기지국 반경과 타임라인을 한눈에 볼 수 있어서 너무 유용합니다. 이것만 있어도 모든 형사들이 다 쓸 것 같은데요?" },
            { who: "현장 형사", org: "사용성 테스트 참여", q: "위치추적자료 입력과 CCTV 탐문 업무를 대체할 수 있을 것 같습니다. 수사에 유용해요!" },
          ].map((v) => (
            <li key={v.who} className="s24-lift prose-ko rounded-[24px] border border-line bg-white p-7 md:p-8">
              <figure>
                <div className="flex items-start justify-between">
                  <figcaption className="flex items-center gap-3">
                    <img src="/img/o/smile.webp" alt="" className="h-10 w-10" loading="lazy" />
                    <span>
                      <span className="block text-[16px] font-semibold text-[#333d4b]">{v.who}</span>
                      <span className="block text-[13px] text-ink-3">{v.org}</span>
                    </span>
                  </figcaption>
                  <img src="/img/o/quote-mark.svg" alt="" className="h-6 w-auto opacity-10" loading="lazy" />
                </div>
                <blockquote className="mt-5 text-[16px] leading-[1.8] text-ink-2 md:text-[17px]">{v.q}</blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 문의 · 푸터 */

function Contact() {
  return (
    <section className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-[#05080f] px-6 py-28 text-center text-white md:rounded-[36px] md:py-40">
        <img src="/img/dark-hand.webp" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" loading="lazy" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#05080f]/60" />
        <div className="prose-ko mx-auto max-w-[40rem]">
          <img src="/img/susa24-wordmark.svg" alt="수사24" className="mx-auto h-10 w-auto md:h-12" loading="lazy" />
          <p className="mt-10 text-[21px] font-bold leading-[1.6] tracking-[-0.025em] sm:text-[26px] md:text-[30px]">
            데이터 추출·시계열화·시각화가 <br className="sm:hidden" />
            필요한 <br className="hidden sm:block" />
            특수·전문 분야, <br className="sm:hidden" />
            도입을 함께 검토합니다
          </p>
          <p className="mt-5 text-[16px] text-white/60 md:text-[18px]">제품 시연 · 시범도입 및 실증 · 기술 협업</p>
          <a href={MAILTO} onClick={contactClick} className="mt-12 inline-flex items-center gap-1.5 s24-press rounded-2xl bg-white px-7 py-3.5 text-[16px] font-semibold text-ink hover:bg-[#e8ebee]">
            도입·협업 문의 <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-dvh bg-white font-body text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <DataProcessing />
        <Analysis />
        <Fieldwork />
        <Voices />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

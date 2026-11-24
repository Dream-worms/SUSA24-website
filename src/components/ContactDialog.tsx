import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, X } from "lucide-react";

export const MAIL = "dreamworms.team@gmail.com";

/* 도입 문의 창: 어디서든 openContact()로 연다. 적은 내용을 받는 주소로 메일을 바로 쓰게 해 준다. */
const EVENT = "s24:contact";
export const openContact = () => window.dispatchEvent(new Event(EVENT));

const TOPICS = ["제품 시연", "시범도입 및 실증", "기술 협업", "기타"];
const SUBJECT = "[수사24] 도입·협업 문의";

export function ContactDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const open = () => ref.current?.showModal();
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  const compose = (form: HTMLFormElement) => {
    const f = new FormData(form);
    const body = [
      `문의 유형: ${topic}`,
      `이름·소속: ${f.get("who") || ""}`,
      `연락처: ${f.get("contact") || ""}`,
      "",
      String(f.get("message") || ""),
    ].join("\n");
    return { subject: `${SUBJECT} - ${topic}`, body };
  };

  const sendGmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { subject, body } = compose(e.currentTarget);
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(MAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener");
  };

  const sendApp = (form: HTMLFormElement | null) => {
    if (!form || !form.reportValidity()) return;
    const { subject, body } = compose(form);
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* 복사가 막힌 브라우저는 주소를 직접 보고 적으면 된다 */
    }
  };

  const field = "mt-2 w-full rounded-xl bg-ground-2 px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-[#b0b8c1] focus:bg-white focus:ring-2 focus:ring-blue";

  return (
    <dialog
      ref={ref}
      aria-labelledby="contact-title"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="s24-dialog m-auto w-[min(520px,calc(100vw-24px))] rounded-[28px] bg-white p-0 text-ink shadow-[0_24px_80px_-24px_rgba(0,27,55,0.35)] backdrop:bg-[rgba(0,12,30,0.45)] backdrop:backdrop-blur-[2px]"
    >
      <form onSubmit={sendGmail} className="prose-ko max-h-[calc(100dvh-24px)] overflow-y-auto px-6 pb-6 pt-7 md:px-8 md:pb-8 md:pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="contact-title" className="text-[22px] font-bold leading-[1.45] tracking-[-0.025em] text-[#333d4b]">도입·협업 문의</h2>
            <p className="mt-1 text-[15px] leading-[1.7] text-ink-3">적어 주신 내용으로 메일이 바로 써져요.</p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} aria-label="닫기" className="s24-press -mr-2 -mt-1 rounded-full p-2 text-ink-3 hover:bg-ground-2">
            <X size={20} aria-hidden />
          </button>
        </div>

        <fieldset className="mt-6">
          <legend className="text-[14px] font-semibold text-ink-2">문의 유형</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
                className={`s24-press rounded-full px-4 py-2 text-[14px] font-semibold ${topic === t ? "bg-blue text-white" : "bg-ground-2 text-ink-2 hover:bg-[#e8ebee]"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="mt-5 block text-[14px] font-semibold text-ink-2">
          이름·소속 <span className="text-blue">*</span>
          <input name="who" required autoComplete="organization" placeholder="예시: 홍길동 / OO경찰서 형사과" className={field} />
        </label>
        <label className="mt-4 block text-[14px] font-semibold text-ink-2">
          연락처
          <input name="contact" autoComplete="tel" placeholder="전화번호나 메일 주소" className={field} />
        </label>
        <label className="mt-4 block text-[14px] font-semibold text-ink-2">
          문의 내용 <span className="text-blue">*</span>
          <textarea name="message" required rows={4} placeholder="궁금한 점이나 원하는 일정을 적어 주세요." className={`${field} resize-none leading-[1.7]`} />
        </label>

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <button type="submit" className="s24-press rounded-2xl bg-blue px-5 py-3.5 text-[16px] font-semibold text-white hover:bg-[#1b64da]">
            Gmail로 보내기
          </button>
          <button
            type="button"
            onClick={(e) => sendApp(e.currentTarget.form)}
            className="s24-press rounded-2xl bg-ground-2 px-5 py-3.5 text-[16px] font-semibold text-ink-2 hover:bg-[#e8ebee]"
          >
            메일 앱으로 보내기
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3">
          <span className="min-w-0">
            <span className="block text-[13px] text-ink-3">받는 주소</span>
            <span className="block truncate text-[15px] font-medium text-ink-2">{MAIL}</span>
          </span>
          <button type="button" onClick={copy} className="s24-press inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ground-2 px-3 py-2 text-[14px] font-semibold text-ink-2 hover:bg-[#e8ebee]">
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            {copied ? "복사했어요" : "주소 복사"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

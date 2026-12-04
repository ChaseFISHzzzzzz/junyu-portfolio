"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, RotateCcw, X } from "lucide-react";
import "./portfolio-chat.css";

type Locale = "zh" | "en";
type Source = { title: string; url: string };
type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
};
type ChatError = "unavailable" | "rate-limit" | "daily-limit" | "busy" | "connection";

const MAX_QUESTION_LENGTH = 1000;
const MAX_MESSAGES = 16;
const copy = {
  zh: {
    launcher: "问问 Junyu",
    title: "聊聊 Junyu",
    subtitle: "从经历，到想法。",
    close: "关闭作品集助手",
    reset: "清空对话",
    resetDone: "对话已清空。",
    welcome: "你好，很高兴在这里遇见你。",
    introduction: "我是 Junyu 的 AI 作品集助手。可以和我聊聊 Junyu 的实习、项目、研究，以及合作方向。",
    suggestionsLabel: "也许，你想从这里开始",
    suggestions: [
      { label: "实习经历", question: "Junyu 的实习经历有哪些亮点？" },
      { label: "ContextID 项目", question: "ContextID 解决了什么问题？" },
      { label: "研究方向", question: "Junyu 关注哪些研究方向？" },
      { label: "联系与合作", question: "如何联系 Junyu，聊聊合作机会？" },
    ],
    conversation: "与作品集助手的对话",
    assistant: "作品集助手",
    you: "你",
    sources: "相关资料",
    working: "正在查阅作品集…",
    input: "关于 Junyu 的问题",
    placeholder: "有什么想了解的？",
    send: "发送问题",
    inputHint: "Enter 发送 · Shift + Enter 换行",
    limit: "最多 1000 个字符",
    privacy: "AI 根据作品集公开资料回答；问题会交给阿里云模型处理。请勿填写隐私信息。",
    retry: "再试一次",
    contact: "也可以直接联系 Junyu",
    errors: {
      unavailable: "助手暂时休息中，请稍后再试。",
      "rate-limit": "提问有些频繁，请稍等片刻再试。",
      "daily-limit": "今天的提问额度已用完，明天再来聊聊，也可以直接联系 Junyu。",
      busy: "助手正在回答其他访客，请稍后再试。",
      connection: "这次没能收到回答，请稍后重试。",
    },
  },
  en: {
    launcher: "Ask Junyu",
    title: "A little about Junyu",
    subtitle: "Experiences, projects, and ideas.",
    close: "Close portfolio assistant",
    reset: "Clear conversation",
    resetDone: "Conversation cleared.",
    welcome: "Hello, lovely to meet you here.",
    introduction:
      "I’m Junyu’s AI portfolio assistant. Ask me about Junyu’s internships, projects, research, or ways to collaborate.",
    suggestionsLabel: "A few places to begin",
    suggestions: [
      {
        label: "Internship experience",
        question: "What are the highlights of Junyu’s internship experience?",
      },
      { label: "The ContextID project", question: "What problem does ContextID solve?" },
      { label: "Research interests", question: "What research topics does Junyu focus on?" },
      { label: "Get in touch", question: "How can I contact Junyu about a collaboration?" },
    ],
    conversation: "Conversation with the portfolio assistant",
    assistant: "Portfolio assistant",
    you: "You",
    sources: "Related reading",
    working: "Looking through the portfolio…",
    input: "Your question about Junyu",
    placeholder: "What would you like to know?",
    send: "Send question",
    inputHint: "Enter to send · Shift + Enter for a new line",
    limit: "Maximum 1,000 characters",
    privacy:
      "AI answers from public portfolio information. Questions are processed by an Alibaba Cloud model. Please leave out private information.",
    retry: "Try again",
    contact: "You can also contact Junyu directly",
    errors: {
      unavailable: "The assistant is taking a break. Please try again later.",
      "rate-limit": "A few too many questions at once. Please wait a moment and try again.",
      "daily-limit": "Today’s question limit has been reached. Please come back tomorrow (China time), or contact Junyu directly.",
      busy: "The assistant is helping other visitors. Please try again shortly.",
      connection: "We couldn’t get an answer this time. Please try again shortly.",
    },
  },
};

// The API vets sources against the portfolio corpus. Also reject unsafe URL
// schemes here before turning any response data into a clickable link.
function readSources(value: unknown): Source[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value
    .flatMap((source: unknown) => {
      if (!source || typeof source !== "object") return [];
      const { title, url } = source as Record<string, unknown>;
      if (typeof title !== "string" || typeof url !== "string") return [];
      if (
        !title.trim() ||
        url !== url.trim() ||
        url.includes("\\") ||
        Array.from(url).some((character) => character.charCodeAt(0) <= 32)
      )
        return [];
      try {
        const parsed = new URL(url, window.location.origin);
        const local =
          url.startsWith("/") && !url.startsWith("//") && parsed.origin === window.location.origin;
        const external =
          url.startsWith("https://") &&
          parsed.protocol === "https:" &&
          !parsed.username &&
          !parsed.password;
        if ((!local && !external) || seen.has(url)) return [];
        seen.add(url);
        return [{ title: title.trim().slice(0, 160), url }];
      } catch {
        return [];
      }
    })
    .slice(0, 6);
}

export function PortfolioChat() {
  const [locale, setLocale] = useState<Locale>("zh");
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<ChatError | null>(null);
  const [wasReset, setWasReset] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const requestVersion = useRef(0);
  const messageId = useRef(0);
  const id = useId();
  const titleId = `${id}-title`;
  const privacyId = `${id}-privacy`;
  const limitId = `${id}-limit`;
  const dialogId = `${id}-dialog`;
  const text = copy[locale];

  useEffect(() => {
    const root = document.documentElement;
    const updateLocale = () => setLocale(root.lang.toLowerCase().startsWith("en") ? "en" : "zh");
    updateLocale();
    const observer = new MutationObserver(updateLocale);
    observer.observe(root, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  useEffect(
    () => () => {
      requestVersion.current += 1;
      requestRef.current?.abort();
    },
    [],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      // Focus the title on opening so the mobile keyboard does not obscure the
      // welcome. The native modal supplies focus containment and inert content.
      headingRef.current?.focus({ preventScroll: true });
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending, error, isOpen]);

  function closeChat() {
    dialogRef.current?.close();
    setIsOpen(false);
    requestAnimationFrame(() => {
      if (!dialogRef.current?.open) launcherRef.current?.focus({ preventScroll: true });
    });
  }

  function resetChat() {
    requestVersion.current += 1;
    requestRef.current?.abort();
    requestRef.current = null;
    setMessages([]);
    setDraft("");
    setIsSending(false);
    setError(null);
    setWasReset(true);
    inputRef.current?.focus({ preventScroll: true });
  }

  async function requestAnswer(nextMessages: Message[]) {
    // The ref also blocks duplicate submissions before React has re-rendered.
    if (requestRef.current) return;
    const controller = new AbortController();
    requestRef.current = controller;
    const version = ++requestVersion.current;
    const timer = window.setTimeout(() => controller.abort(), 60000);
    setMessages(nextMessages);
    setIsSending(true);
    setError(null);
    setWasReset(false);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content }) => ({ role, content })),
          locale,
        }),
      });
      if (version !== requestVersion.current) return;
      if (!response.ok) {
        const failure: unknown = await response.json().catch(() => null);
        const code = failure && typeof failure === "object" && "error" in failure ? failure.error : null;
        if (version !== requestVersion.current) return;
        setError(
          response.status === 503
            ? "unavailable"
            : response.status === 429
              ? code === "daily_limit" ? "daily-limit" : code === "busy" ? "busy" : "rate-limit"
              : "connection",
        );
        return;
      }
      const data: unknown = await response.json();
      if (version !== requestVersion.current) return;
      if (
        !data ||
        typeof data !== "object" ||
        !("answer" in data) ||
        typeof data.answer !== "string" ||
        !data.answer.trim()
      ) {
        setError("connection");
        return;
      }
      const answer: Message = {
        id: ++messageId.current,
        role: "assistant",
        content: data.answer.trim(),
        sources: readSources("sources" in data ? data.sources : []),
      };
      setMessages([...nextMessages, answer].slice(-MAX_MESSAGES));
    } catch {
      if (version === requestVersion.current) setError("connection");
    } finally {
      window.clearTimeout(timer);
      if (version === requestVersion.current) {
        requestRef.current = null;
        setIsSending(false);
      }
    }
  }

  function sendQuestion(question: string) {
    const content = question.trim().slice(0, MAX_QUESTION_LENGTH);
    if (!content || requestRef.current) return;
    // A new question replaces an unanswered failed attempt. Retry, below,
    // resends that attempt without adding the same user message twice.
    const history = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    const questionMessage: Message = { id: ++messageId.current, role: "user", content };
    const nextMessages = [...history, questionMessage].slice(-(MAX_MESSAGES - 1));
    setDraft("");
    void requestAnswer(nextMessages);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(draft);
  }

  return (
    <div className="portfolio-chat" data-no-translate translate="no">
      <button
        ref={launcherRef}
        className="portfolio-chat-launcher"
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={dialogId}
      >
        <span className="portfolio-chat-mark" aria-hidden="true">
          <img src="/assets/junyu-silver-mark.webp" alt="" width={40} height={40} />
        </span>
        <span>{text.launcher}</span>
        <span className="portfolio-chat-ai" aria-label="AI">
          AI
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="portfolio-chat-dialog"
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
        onCancel={(event) => {
          event.preventDefault();
          closeChat();
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            closeChat();
        }}
      >
        <div className="portfolio-chat-panel">
          <header className="portfolio-chat-header">
            <div className="portfolio-chat-identity">
              <span className="portfolio-chat-header-mark" aria-hidden="true">
                <img src="/assets/junyu-silver-mark.webp" alt="" width={48} height={48} />
              </span>
              <div>
                <p className="portfolio-chat-eyebrow">PORTFOLIO / AI</p>
                <h2 id={titleId} ref={headingRef} tabIndex={-1}>
                  {text.title}
                </h2>
                <p className="portfolio-chat-subtitle">{text.subtitle}</p>
              </div>
            </div>
            <div className="portfolio-chat-actions">
              <button
                type="button"
                className="portfolio-chat-icon-button"
                onClick={resetChat}
                disabled={!messages.length && !draft}
                aria-label={text.reset}
                title={text.reset}
              >
                <RotateCcw size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="portfolio-chat-icon-button"
                onClick={closeChat}
                aria-label={text.close}
                title={text.close}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="portfolio-chat-scroll">
            {messages.length === 0 && (
              <div className="portfolio-chat-welcome">
                <p className="portfolio-chat-welcome-title">{text.welcome}</p>
                <p>{text.introduction}</p>
                <p className="portfolio-chat-suggestions-label">{text.suggestionsLabel}</p>
                <div className="portfolio-chat-suggestions">
                  {text.suggestions.map((suggestion) => (
                    <button
                      key={suggestion.label}
                      type="button"
                      onClick={() => sendQuestion(suggestion.question)}
                    >
                      <span>{suggestion.label}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div
              className="portfolio-chat-messages"
              role="log"
              aria-label={text.conversation}
              aria-live="polite"
              aria-relevant="additions text"
              aria-busy={isSending}
            >
              {messages.map((message) => (
                <div key={message.id} className={`portfolio-chat-message is-${message.role}`}>
                  <span className="portfolio-chat-speaker">
                    {message.role === "user" ? text.you : text.assistant}
                  </span>
                  <p className="portfolio-chat-message-content">{message.content}</p>
                  {!!message.sources?.length && (
                    <div className="portfolio-chat-sources">
                      <span>{text.sources}</span>
                      <ul>
                        {message.sources.map((source) => (
                          <li key={source.url}>
                            <a
                              href={source.url}
                              target={source.url.startsWith("https://") ? "_blank" : undefined}
                              rel={
                                source.url.startsWith("https://")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              onClick={source.url.startsWith("/") ? closeChat : undefined}
                            >
                              {source.title}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {isSending && (
              <div className="portfolio-chat-working" role="status">
                <span className="portfolio-chat-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>{text.working}</span>
              </div>
            )}
            {error && (
              <div className="portfolio-chat-error">
                <p role="alert">{text.errors[error]}</p>
                <button type="button" onClick={() => void requestAnswer(messages)}>
                  <RotateCcw size={13} aria-hidden="true" />
                  {text.retry}
                </button>
                {error === "unavailable" && (
                  <a href="/#contact" onClick={closeChat}>
                    {text.contact}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          <form className="portfolio-chat-composer" onSubmit={submit}>
            <label className="portfolio-chat-sr-only" htmlFor={`${id}-input`}>
              {text.input}
            </label>
            <div className="portfolio-chat-input-wrap">
              <textarea
                ref={inputRef}
                id={`${id}-input`}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    sendQuestion(draft);
                  }
                }}
                rows={2}
                maxLength={MAX_QUESTION_LENGTH}
                placeholder={text.placeholder}
                aria-describedby={`${privacyId} ${limitId}`}
              />
              <button
                type="submit"
                className="portfolio-chat-send"
                disabled={isSending || !draft.trim()}
                aria-label={text.send}
                title={text.send}
              >
                <ArrowUp size={19} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <div className="portfolio-chat-input-meta">
              <span className="portfolio-chat-keyboard-hint">{text.inputHint}</span>
              <span
                id={limitId}
                className={draft.length === MAX_QUESTION_LENGTH ? "is-at-limit" : ""}
                aria-label={`${draft.length} / ${MAX_QUESTION_LENGTH}. ${text.limit}`}
              >
                {draft.length}/{MAX_QUESTION_LENGTH}
              </span>
            </div>
            <p id={privacyId} className="portfolio-chat-privacy">
              {text.privacy}
            </p>
          </form>
          <span className="portfolio-chat-sr-only" role="status">
            {wasReset ? text.resetDone : ""}
          </span>
        </div>
      </dialog>
    </div>
  );
}

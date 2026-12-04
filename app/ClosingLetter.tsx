'use client';
import { Translate } from './SitePreferences';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { designs, type Design } from './content';
import { BrandLogo } from './BrandLogo';
import { copyEmailAddress } from './copy-email';

const contactEmail = '373483751@qq.com';

const pieces = [
  {
    image: 'tencent-forest.webp',
    label: '实习 / 绘本节奏 · 游戏实录',
    href: '/experience/tencent#tencent-games',
    project: '',
    preview: '',
    position: 'center',
  },
  {
    image: '',
    label: '创业 / ContextID · 个人记忆',
    href: '#startup',
    project: '',
    preview: 'context-cn.html',
    position: 'center',
  },
  {
    image: 'research-jmir-page.webp',
    label: '研究 / 对话式 AI 与数字健康',
    href: '#research',
    project: '',
    preview: '',
    position: 'center 12%',
  },
  {
    image: 'project-jiuzhang.webp',
    label: '校园 / 九璋 · 国风游戏',
    href: '',
    project: 'jiuzhang',
    preview: '',
    position: 'center',
  },
  {
    image: 'junyu-travel.webp',
    label: '生活 / 迎着太阳，去远方',
    href: '#life',
    project: '',
    preview: '',
    position: 'center 60%',
  },
  {
    image: 'mr-room-view.jpg',
    label: '探索 / MR 空间与材料感知',
    href: '',
    project: 'mr',
    preview: '',
    position: 'center',
  },
];

export function ClosingLetter({
  onSelect,
}: {
  onSelect: (design: Design) => void;
}) {
  const collage = useRef<HTMLDivElement>(null);
  const collagePreview = useRef<HTMLIFrameElement>(null);
  const assembly = useRef<HTMLDivElement>(null);
  const letter = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const [mailHelp, setMailHelp] = useState(false);
  const manualEmail = useRef<HTMLInputElement>(null);
  const [spread, setSpread] = useState(false);
  const replayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const node = collage.current;
    if (!node) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let entered = false;
    const center = node.querySelector<HTMLElement>('.collage-center');
    const stage = node.querySelector<HTMLElement>('.collage-stage');
    const cards = Array.from(
      node.querySelectorAll<HTMLElement>('.collage-piece'),
    );
    const fitLayout = () => {
      if (!center || !stage) return;
      const mobile = window.innerWidth <= 600;
      const tablet = window.innerWidth <= 900;
      const centerY = mobile ? 0.62 : 0.5;
      const xs = mobile
        ? [-0.25, 0.25, -0.25, 0.25, -0.25, 0.25]
        : [-0.34, 0, 0.34, -0.34, 0, 0.34];
      const ys = mobile
        ? [0.14, 0.14, 0.35, 0.35, 0.88, 0.88]
        : [0.25, tablet ? 0.16 : 0.14, 0.25, 0.76, tablet ? 0.85 : 0.87, 0.76];
      const angles = mobile ? [-7, 5, -5, 6, -5, 5] : [-9, 4, 8, -5, -3, 8];
      const boxes = cards.map((card, i) => {
        const radians = (Math.abs(angles[i]) * Math.PI) / 180;
        return {
          x: xs[i] * stage.clientWidth,
          y: ys[i],
          w:
            (card.offsetWidth * Math.cos(radians) +
              card.offsetHeight * Math.sin(radians)) /
            2,
          h:
            (card.offsetHeight * Math.cos(radians) +
              card.offsetWidth * Math.sin(radians)) /
            2,
        };
      });
      let height = mobile ? 850 : tablet ? 700 : 800;
      for (const box of boxes) {
        if (Math.abs(box.x) < center.offsetWidth / 2 + box.w + 24) {
          height = Math.max(
            height,
            (center.offsetHeight / 2 + box.h + 32) / Math.abs(box.y - centerY),
          );
        }
      }
      for (let i = 0; i < boxes.length; i++)
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i],
            b = boxes[j];
          if (
            Math.abs(a.x - b.x) < a.w + b.w + 12 &&
            Math.abs(a.y - b.y) > 0.01
          )
            height = Math.max(height, (a.h + b.h + 28) / Math.abs(a.y - b.y));
        }
      const value = `${Math.ceil(height)}px`;
      if (node.style.getPropertyValue('--collage-fit-height') !== value)
        node.style.setProperty('--collage-fit-height', value);
    };
    const draw = () => {
      frame = 0;
      fitLayout();
      node.style.setProperty(
        '--collage-preview-scale',
        String(
          (collagePreview.current?.parentElement?.clientWidth || 320) / 1280,
        ),
      );
      const top = node.getBoundingClientRect().top;
      if (preference.matches || top < window.innerHeight * 0.28) {
        if (!entered) {
          entered = true;
          setSpread(true);
        }
      } else if (top > window.innerHeight * 0.92) {
        entered = false;
        setSpread(false);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(schedule);
    if (center) resize.observe(center);
    cards.forEach((card) => resize.observe(card));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      if (replayTimer.current) clearTimeout(replayTimer.current);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, []);
  const replaySpread = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (replayTimer.current) clearTimeout(replayTimer.current);
    setSpread(false);
    replayTimer.current = setTimeout(() => setSpread(true), 650);
  };
  useEffect(() => {
    const shell = assembly.current,
      paper = letter.current;
    if (!shell || !paper) return;
    let measureFrame = 0;
    const measure = () => {
      const h = shell.clientWidth * 1.5;
      shell.style.setProperty('--envelope-height', `${h}px`);
      const height = `${Math.ceil(Math.max(h, paper.offsetHeight + h * 0.3756 + 44))}px`;
      if (shell.style.height !== height) shell.style.height = height;
    };
    measure();
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    });
    resize.observe(shell);
    resize.observe(paper);
    const reveal = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setOpen(true);
          reveal.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    reveal.observe(shell);
    return () => {
      cancelAnimationFrame(measureFrame);
      resize.disconnect();
      reveal.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timeout);
  }, [copied]);
  useEffect(() => {
    if (manualCopy) {
      manualEmail.current?.focus({ preventScroll: true });
      manualEmail.current?.select();
    }
  }, [manualCopy]);
  const copy = async () => {
    const success = await copyEmailAddress(contactEmail);
    setCopied(success);
    setManualCopy(!success);
    if (success) setMailHelp(false);
  };
  return (
    <Translate>
      {
        <section className="closing-section" id="contact">
          <div className="collage-intro section">
            <span className="eyebrow">
              ALL THESE LITTLE THINGS / 这些切面，都是我
            </span>
            <p>
              研究、造物、记录生活。
              <br />
              这些不同的切面，拼成了我。
            </p>
          </div>
          <div
            className={`personal-collage collage-gallery collage-burst ${spread ? 'is-spread' : 'is-stacked'}`}
            ref={collage}
          >
            <div className="collage-stage">
              <div className="collage-center">
                <Plus size={23} strokeWidth={1} />
                <span>ALWAYS CURIOUS</span>
                <h2>
                  Junyu
                  <br />
                  <em>Zhou.</em>
                </h2>
                <p>
                  想法很多，
                  <br />
                  也愿意一件件做出来。
                </p>
                <button
                  className="collage-replay"
                  onClick={replaySpread}
                  aria-label="重新播放照片铺开动画"
                >
                  <RotateCcw size={14} /> 再铺开一次
                </button>
              </div>
              {pieces.map((piece, i) => (
                <button
                  className="collage-piece"
                  tabIndex={spread ? 0 : -1}
                  data-card={i}
                  key={piece.label}
                  onClick={() => {
                    if (piece.project)
                      onSelect(designs.find((d) => d.id === piece.project)!);
                    else if (piece.href.startsWith('#'))
                      window.location.hash = piece.href;
                    else window.location.assign(piece.href);
                  }}
                  aria-label={`查看相关项目：${piece.label}`}
                >
                  <span className="collage-card-visual">
                    {piece.preview ? (
                      <iframe
                        ref={collagePreview}
                        src={`/previews/${piece.preview}`}
                        title="ContextID 产品界面"
                        loading="lazy"
                        sandbox="allow-same-origin"
                        tabIndex={-1}
                        inert
                        aria-hidden="true"
                      />
                    ) : (
                      <img
                        src={`/assets/${piece.image}`}
                        alt={piece.label}
                        loading="lazy"
                        style={{ objectPosition: piece.position }}
                      />
                    )}
                  </span>
                  <span>
                    {piece.label}
                    <ArrowUpRight size={11} />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="letter-heading">
            <span className="eyebrow">ONE MORE THING…</span>
            <h2>
              最后，<em>有一封信给你。</em>
            </h2>
            <p>给下一位同事、合作者，和同样好奇的你。</p>
          </div>
          <div
            className={`envelope-assembly ${open ? 'is-open' : ''}`}
            ref={assembly}
          >
            <div className="envelope-material envelope-back" aria-hidden="true">
              <img
                src="/assets/open-envelope.webp"
                alt=""
                width="1024"
                height="1536"
                loading="lazy"
              />
            </div>
            <div className="letter-clip">
              <article
                className="personal-letter"
                id="personal-letter"
                ref={letter}
                aria-hidden={!open}
                inert={!open}
              >
                <div className="letter-stationery">
                  <span>FROM JUNYU, WITH CURIOSITY</span>
                  <span>↗</span>
                </div>
                <p className="letter-salutation">你好，未来的同行者：</p>
                <p>谢谢你读到这里。</p>
                <p>
                  这些作品记录了我从人机交互、视觉设计走向 AI
                  产品的过程，也记录了我把想法做出来的尝试。
                </p>
                <p>
                  我喜欢理解问题，也喜欢亲手试一试：让研究长出界面，让想象变成可以被体验的东西。
                </p>
                <p>
                  如果你正在做一件有意思的事，或希望聊聊产品、设计与研究，欢迎给我写信。
                </p>
                <p>期待我们的下一次对话。</p>
                <div className="letter-signature">
                  <span>Junyu Zhou</span>
                  <small>周珺瑜</small>
                </div>
              </article>
            </div>
            <div
              className="envelope-material envelope-front"
              aria-hidden="true"
            >
              <img
                src="/assets/open-envelope.webp"
                alt=""
                width="1024"
                height="1536"
                loading="lazy"
              />
            </div>
            <button
              className="envelope-toggle"
              aria-expanded={open}
              aria-controls="personal-letter"
              onClick={() => setOpen((value) => !value)}
            >
              <BrandLogo />
              <small>{open ? '收起这封信' : '打开这封信'}</small>
            </button>
            <span className="envelope-address" aria-hidden="true">
              TO: THE NEXT CHAPTER
              <br />
              LET'S MAKE SOMETHING.
            </span>
          </div>
          <div className="letter-contact section">
            <div className="contact-links">
              <a
                href={`mailto:${contactEmail}`}
                aria-label="用邮件应用联系周珺瑜"
                title="用邮件应用发送邮件"
                onClick={() => setMailHelp(true)}
              >
                <Mail size={20} />
                <span>373483751@qq.com</span>
                <ArrowUpRight />
              </a>
              <button type="button" onClick={copy} aria-label="复制邮箱地址">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span aria-live="polite">{copied ? '已复制' : '复制邮箱'}</span>
              </button>
            </div>
            <div className="contact-feedback" role="status" aria-live="polite">
              {manualCopy ? (
                <>
                  <label htmlFor="contact-email-manual">请选中下方邮箱，长按或使用快捷键复制。</label>
                  <input
                    id="contact-email-manual"
                    ref={manualEmail}
                    value={contactEmail}
                    readOnly
                    aria-label="可手动复制的邮箱地址"
                    onFocus={(event) => event.currentTarget.select()}
                    onClick={(event) => event.currentTarget.select()}
                  />
                </>
              ) : mailHelp ? (
                <p>如果没有打开邮件应用，可点击「复制邮箱」，到常用邮箱里写信。</p>
              ) : null}
            </div>
            <div className="contact-note">
              <span>AI 产品 / 交互设计 / 研究合作</span>
              <a href="/documents/resume.pdf" download="周珺瑜-产品简历.pdf">
                下载产品简历 <Download size={15} />
              </a>
            </div>
            <footer className="closing-footer">
              <a href="#home" className="footer-brand" aria-label="周珺瑜首页">
                <BrandLogo /> Junyu Zhou <ArrowUpRight size={16} />
              </a>
              <span>周珺瑜 © 2026</span>
              <a href="#home">回到顶部 ↑</a>
            </footer>
          </div>
        </section>
      }
    </Translate>
  );
}

'use client';
import { Translate } from './SitePreferences';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MoveHorizontal,
  X,
} from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from '@/components/ui/carousel';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { designs, type Design } from './content';
import { websites, caseChapters, type Website } from './case-content';

function WebsitePreview({ project }: { project: Website }) {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const measure = () =>
      element.style.setProperty(
        '--preview-scale',
        String(element.clientWidth / 1280),
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <Translate>
      {
        <div className="website-visual" ref={frame} aria-hidden="true">
          <iframe
            src={`/previews/${project.preview}`}
            title={`${project.title} 网页界面预览`}
            loading="lazy"
            sandbox="allow-same-origin"
            tabIndex={-1}
            inert
          />
        </div>
      }
    </Translate>
  );
}

function BrowserFrame({ project }: { project: Website }) {
  return (
    <Translate>
      {
        <div className="website-browser">
          <div className="browser-chrome" aria-hidden="true">
            <span>
              <i />
              <i />
              <i />
            </span>
            <span>
              {project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
            <ArrowUpRight size={13} />
          </div>
          <WebsitePreview project={project} />
        </div>
      }
    </Translate>
  );
}

export function WorkShowcase() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [website, setWebsite] = useState<Website | null>(null);
  const lastWebsiteButton = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!api) return;
    const select = () => setCurrent(api.selectedScrollSnap());
    select();
    api.on('select', select);
    api.on('reInit', select);
    return () => {
      api.off('select', select);
      api.off('reInit', select);
    };
  }, [api]);
  useEffect(() => {
    if (!api) return;
    const viewport = api.rootNode();
    let distance = 0;
    let lastWheelAt = 0;
    let changedSlide = false;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const horizontal = event.deltaX || (event.shiftKey ? event.deltaY : 0);
      if (
        !horizontal ||
        (!event.shiftKey && Math.abs(event.deltaY) >= Math.abs(horizontal))
      )
        return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastWheelAt > 180) {
        distance = 0;
        changedSlide = false;
      }
      lastWheelAt = now;
      if (changedSlide) return;
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? viewport.clientWidth
            : 1;
      distance += horizontal * unit;
      if (Math.abs(distance) < 40) return;
      if (distance > 0) api.scrollNext();
      else api.scrollPrev();
      // Consume the remainder of this gesture's momentum instead of skipping cards.
      changedSlide = true;
    };
    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', onWheel);
  }, [api]);
  return (
    <Translate>
      {
        <>
          <section className="section works work-showcase" id="startup">
            <div className="section-heading heading-split">
              <div>
                <span className="eyebrow">02 / 创业 · FROM ZERO TO ONE</span>
                <h2>
                  从一个想法，
                  <br />
                  <em>走到真实产品。</em>
                </h2>
              </div>
              <p className="section-note">
                从一个问题开始，
                <br />
                走到可以被体验的答案。
              </p>
            </div>
            <div className="startup-story">
              <div className="startup-note">
                <span className="startup-stamp">PROJECT OWNER</span>
                <h3>
                  ContextID
                  <span>
                    让 AI 记得，
                    <br />
                    也让记忆属于你。
                  </span>
                </h3>
                <p>
                  切换 AI
                  工具时，不必每次重新介绍自己。我从这个问题出发，探索可跨 Agent
                  复用的个人记忆层，把记忆架构、产品交互和长期评测一起推进。
                </p>
                <div className="startup-milestones">
                  <span>2025.07 / AI 黑客松冠军</span>
                  <span>30 万元基金支持</span>
                </div>
              </div>
              <div className="memory-index">
                <span className="eyebrow">THE MEMORY SYSTEM</span>
                <ol>
                  <li>
                    <b>01</b>
                    <div>
                      <strong>记下来，也更新</strong>
                      <p>
                        情景、语义、印象三层记忆；让过时的事实能够被纠正与撤销。
                      </p>
                    </div>
                  </li>
                  <li>
                    <b>02</b>
                    <div>
                      <strong>在不同工具之间流动</strong>
                      <p>
                        通过浏览器插件与 MCP
                        接口，在授权范围内采集、召回与复用上下文。
                      </p>
                    </div>
                  </li>
                  <li>
                    <b>03</b>
                    <div>
                      <strong>用长期任务检验</strong>
                      <p>
                        结合 LongMemEval 与跨 AI
                        轨迹，分析偏好修正、任务恢复与记忆更新。
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
            <div className="work-label">
              <span>01 — AI PRODUCTS & VIBE CODING</span>
              <span>从想法，到正在运行的网页</span>
            </div>
            <Carousel
              className="website-carousel"
              opts={{ align: 'center', loop: true }}
              setApi={setApi}
              aria-label="AI 产品与网站作品"
              tabIndex={0}
            >
              <CarouselContent>
                {websites.map((project, index) => {
                  const offset =
                    (index - current + websites.length) % websites.length;
                  return (
                    <CarouselItem
                      key={project.id}
                      className="website-slide"
                      aria-label={`${index + 1} / ${websites.length}：${project.title}`}
                    >
                      <button
                        className={`website-cover ${current === index ? 'is-selected' : ''}`}
                        data-side={offset === 1 ? 'right' : 'left'}
                        onClick={(event) => {
                          if (current !== index) {
                            api?.scrollTo(index);
                            return;
                          }
                          lastWebsiteButton.current = event.currentTarget;
                          setWebsite(project);
                        }}
                        aria-label={
                          current === index
                            ? `展开 ${project.title} 项目`
                            : `切换到 ${project.title}`
                        }
                      >
                        <BrowserFrame project={project} />
                        <span className="website-cover-label">
                          <span>{project.category}</span>
                          <span>
                            EXPLORE <ArrowUpRight size={16} />
                          </span>
                        </span>
                      </button>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <div className="carousel-bottom">
                <div
                  className="carousel-caption"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <span>{websites[current].title}</span>
                  <h3>{websites[current].subtitle}</h3>
                </div>
                <div className="carousel-controls">
                  <CarouselPrevious aria-label="上一个网站作品" />
                  <span>
                    <b>0{current + 1}</b> / 03
                  </span>
                  <CarouselNext aria-label="下一个网站作品" />
                </div>
              </div>
              <p className="carousel-hint">
                <MoveHorizontal size={15} /> 左右拖动浏览 · 点击封面展开
              </p>
            </Carousel>
            <a
              className="more-experiments"
              href="https://8.134.214.133/profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>还在继续的开发实验</span>
              <span>
                MORE IN PROGRESS <ArrowUpRight size={17} />
              </span>
            </a>
          </section>
          <Dialog
            open={!!website}
            onOpenChange={(open) => {
              if (!open) setWebsite(null);
            }}
          >
            <DialogContent
              className="story-dialog website-dialog"
              showCloseButton={false}
              finalFocus={lastWebsiteButton}
            >
              {website && (
                <>
                  <div className="story-toolbar">
                    <span>WEB EXPERIMENT / {website.title}</span>
                    <DialogClose
                      className="story-close"
                      aria-label="关闭网站作品详情"
                    >
                      <X size={20} />
                    </DialogClose>
                  </div>
                  <div className="website-story-top">
                    <BrowserFrame project={website} />
                    <div className="website-story-intro">
                      <span className="eyebrow">{website.category}</span>
                      <DialogTitle className="story-title">
                        {website.title}
                      </DialogTitle>
                      <h2>{website.subtitle}</h2>
                      <DialogDescription className="story-description">
                        {website.description}
                      </DialogDescription>
                      <p className="story-role">{website.role}</p>
                      <a
                        className="story-action"
                        href={website.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        访问项目网站 <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                  <div className="website-story-points">
                    {website.points.map(([title, text], index) => (
                      <article key={title}>
                        <span>0{index + 1}</span>
                        <h3>{title}</h3>
                        <p>{text}</p>
                      </article>
                    ))}
                  </div>
                  <p className="website-source-note">
                    上方为项目网页的静态界面预览；完整体验请访问项目网站。
                  </p>
                </>
              )}
            </DialogContent>
          </Dialog>
        </>
      }
    </Translate>
  );
}

export function CampusShowcase({
  onSelect,
}: {
  onSelect: (design: Design) => void;
}) {
  return (
    <Translate>
      {
        <section className="section campus-section" id="campus">
          <div className="section-heading heading-split">
            <div>
              <span className="eyebrow">04 / 校园 · LEARN, MAKE, CONNECT</span>
              <h2>
                在校园里，
                <br />
                <em>一起把事情做成。</em>
              </h2>
            </div>
            <p className="section-note">
              从学生组织到跨学科创作，
              <br />
              在协作中练习表达与行动。
            </p>
          </div>
          <div className="campus-records">
            <article>
              <span>01 / ORGANIZE</span>
              <h3>学生会主席</h3>
              <p>在学生组织中参与校园事务，把沟通、组织与协作带进真实实践。</p>
              <small>优秀学生干部 · 优秀共青团干部</small>
            </article>
            <article>
              <span>02 / COMMUNICATE</span>
              <h3>融媒体平台</h3>
              <p>
                担任省级融媒体中心平台首席执行官，在内容表达与组织协同之间积累经验。
              </p>
              <small>内容与传播 / 学生组织经历</small>
            </article>
            <article>
              <span>03 / EXPLORE</span>
              <h3>跨学科的练习</h3>
              <p>
                从港大暑校的可持续议题，到同济大学与华晨宝马创作营，在不同背景的协作中拓宽视角。
              </p>
              <small>可持续发展 · 系统思考 · 设计实践</small>
            </article>
          </div>
          <div className="campus-honors">
            <span>SELECTED RECOGNITION</span>
            <p>
              中国大学生自强之星 · 中国计算机设计大赛一等奖 ·
              挑战杯揭榜挂帅特等奖
            </p>
          </div>
          <div className="work-label design-label">
            <span>02 — DESIGN & INTERACTION</span>
            <span>研究、空间与视觉叙事</span>
          </div>
          <div className="editorial-projects">
            {designs.map((item) => (
              <article
                className={`editorial-project editorial-${item.id}`}
                key={item.id}
              >
                <div className="editorial-copy">
                  <span className="editorial-index">/{item.no}</span>
                  <span className="eyebrow">{item.category}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.subtitle}</h4>
                  <p>{item.description}</p>
                  <button
                    className="case-open-link"
                    onClick={() => onSelect(item)}
                  >
                    阅读项目 <ArrowUpRight size={18} />
                  </button>
                  <span className="editorial-date">{item.date}</span>
                </div>
                <button
                  className="editorial-image"
                  onClick={() => onSelect(item)}
                  aria-label={`查看${item.title}项目图文详情`}
                >
                  <img
                    loading="lazy"
                    src={`/assets/${item.image}`}
                    alt={
                      item.id === 'mr'
                        ? 'MR 空间视野中的悬浮材料库和信息窗口'
                        : item.subtitle
                    }
                  />
                  <span className="image-open">
                    <ArrowUpRight size={25} />
                  </span>
                  <span className="image-caption">
                    {item.id === 'mr'
                      ? 'MATERIAL EXPLORATION IN MIXED REALITY'
                      : 'OPEN THE STORY'}{' '}
                    <span>↗</span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>
      }
    </Translate>
  );
}

export function CaseStudyDialog({
  selected,
  onClose,
  returnFocus,
}: {
  selected: Design | null;
  onClose: () => void;
  returnFocus: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Translate>
      {
        <Dialog
          open={!!selected}
          onOpenChange={(open) => {
            if (!open) onClose();
          }}
        >
          <DialogContent
            className="story-dialog design-story"
            showCloseButton={false}
            finalFocus={returnFocus}
          >
            {selected && (
              <>
                <div className="story-toolbar">
                  <span>DESIGN ARCHIVE / {selected.no}</span>
                  <DialogClose
                    className="story-close"
                    aria-label="关闭项目详情"
                  >
                    <X size={20} />
                  </DialogClose>
                </div>
                <header className="design-story-heading">
                  <div>
                    <span className="eyebrow">{selected.category}</span>
                    <DialogTitle className="story-title">
                      {selected.title}
                    </DialogTitle>
                    <p className="story-subtitle">{selected.subtitle}</p>
                  </div>
                  <div>
                    <span className="story-date">{selected.date}</span>
                    <p>{selected.role}</p>
                    <span className="story-status">{selected.note}</span>
                  </div>
                </header>
                <figure className="story-hero">
                  <img
                    src={`/assets/${selected.image}`}
                    alt={selected.subtitle}
                  />
                </figure>
                <div className="story-summary">
                  <span className="eyebrow">THE QUESTION</span>
                  <DialogDescription className="story-description">
                    {selected.description}
                  </DialogDescription>
                  <ArrowDown size={30} strokeWidth={1} />
                </div>
                <div className="story-chapters">
                  {caseChapters[selected.id].map((chapter) => (
                    <section className="story-chapter" key={chapter.label}>
                      <div className="chapter-copy">
                        <span className="eyebrow">{chapter.label}</span>
                        <h2>{chapter.title}</h2>
                        <p>{chapter.text}</p>
                      </div>
                      <figure>
                        <a
                          href={`/assets/${chapter.image}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`查看原图：${chapter.caption}`}
                        >
                          <img
                            src={`/assets/${chapter.image}`}
                            alt={chapter.caption}
                            loading="lazy"
                          />
                        </a>
                        <figcaption>
                          <span>{chapter.caption}</span>
                          <span>
                            查看原图 <ArrowUpRight size={13} />
                          </span>
                        </figcaption>
                      </figure>
                    </section>
                  ))}
                </div>
                <div className="story-ending">
                  <span>THANK YOU FOR READING</span>
                  <a href="mailto:373483751@qq.com">
                    聊聊这个项目 <ArrowRight size={19} />
                  </a>
                  <DialogClose className="back-to-work">
                    返回作品集 ↗
                  </DialogClose>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      }
    </Translate>
  );
}

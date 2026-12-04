'use client';
import { Translate } from './SitePreferences';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type KeyboardEvent,
} from 'react';
import {
  ArrowUpRight,
  GripHorizontal,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

const software: Record<
  string,
  { name: string; image: string; url: string; wide?: boolean }[]
> = {
  design: [
    { name: 'Figma', image: 'figma.png', url: 'https://www.figma.com/' },
    {
      name: 'Blender',
      image: 'blender.png',
      url: 'https://www.blender.org/',
      wide: true,
    },
    {
      name: 'Audacity®',
      image: 'audacity.svg',
      url: 'https://www.audacityteam.org/',
    },
  ],
  data: [
    { name: 'Python', image: 'python.svg', url: 'https://www.python.org/' },
    {
      name: 'Matplotlib',
      image: 'matplotlib.svg',
      url: 'https://matplotlib.org/',
      wide: true,
    },
  ],
  code: [
    { name: 'Python', image: 'python.svg', url: 'https://www.python.org/' },
  ],
};
const skills = [
  {
    id: 'ai',
    title: 'AI 工具与应用',
    en: 'AI & MAKING',
    tools: ['Vibe Coding', 'Skill 设计 · Agent 记忆', 'MCP 接口 · 大模型评测'],
    note: '从想法到可玩的小游戏，再到跨工具的记忆与评测。',
    link: '/experience/tencent',
    label: '腾讯 / AI 产品',
    color: 'lemon',
  },
  {
    id: 'design',
    title: '设计',
    en: 'DESIGN',
    tools: [
      'Figma · Axure',
      'Photoshop · Illustrator',
      'Blender · Rhino',
      'Premiere · After Effects · Audacity',
    ],
    note: '把研究、信息结构和视觉表达，整理成能被理解与使用的体验。',
    link: '/#campus',
    label: '看设计作品',
    color: 'blue',
  },
  {
    id: 'data',
    title: '数据分析',
    en: 'DATA & INSIGHT',
    tools: ['MySQL · Python', 'A/B 实验 · 行为归因', '数据可视化 · 大模型评测'],
    note: '跟踪实验，梳理用户路径，把数据变化转化为产品判断。',
    link: '/experience/dewu',
    label: '得物 / 推荐策略',
    color: 'pink',
  },
  {
    id: 'product',
    title: '产品',
    en: 'PRODUCT THINKING',
    tools: [
      '需求调研 · 用户访谈',
      'PRD · 原型 · 竞品分析',
      '跨部门协同 · 功能验收',
    ],
    note: '从需求调研到交付验收，把复杂流程拆成可落地的功能。',
    link: '/experience/iflytek',
    label: '讯飞 / 数据产品',
    color: 'mint',
  },
  {
    id: 'code',
    title: '代码与交互',
    en: 'CODE & INTERACTION',
    tools: [
      'Python · Unity',
      'Arduino · TouchDesigner',
      '交互原型 · Vibe Coding',
    ],
    note: '让方案能被实际体验，用可运行的原型继续验证问题。',
    link: '/experience/tencent#tencent-games',
    label: '打开我的游戏机',
    color: 'ivory',
  },
];
type Offset = { x: number; y: number };
function SkillNote({ skill }: { skill: (typeof skills)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const node = useRef<HTMLElement>(null);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    start: Offset;
    bounds: { left: number; right: number; top: number; bottom: number };
  } | null>(null);
  const displayOffset = offset;
  useEffect(() => {
    const board = node.current?.parentElement;
    if (!board) return;
    let width = board.clientWidth;
    const observer = new ResizeObserver(() => {
      if (Math.abs(board.clientWidth - width) < 1) return;
      width = board.clientWidth;
      drag.current = null;
      setOffset({ x: 0, y: 0 });
    });
    observer.observe(board);
    return () => observer.disconnect();
  }, []);
  function bounds() {
    const rect = node.current!.getBoundingClientRect();
    const board = node.current!.parentElement!.getBoundingClientRect();
    const limits = {
      left: board.left - rect.left + offset.x + 5,
      right: board.right - rect.right + offset.x - 5,
      top: board.top - rect.top + offset.y + 5,
      bottom: board.bottom - rect.bottom + offset.y - 5,
    };
    if (limits.left > limits.right) limits.left = limits.right = 0;
    if (limits.top > limits.bottom) limits.top = limits.bottom = 0;
    return limits;
  }
  function begin(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || !node.current) return;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      start: displayOffset,
      bounds: bounds(),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    setOffset({
      x: Math.min(
        d.bounds.right,
        Math.max(d.bounds.left, d.start.x + event.clientX - d.x),
      ),
      y: Math.min(
        d.bounds.bottom,
        Math.max(d.bounds.top, d.start.y + event.clientY - d.y),
      ),
    });
  }
  function keys(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Escape'].includes(
        event.key,
      )
    )
      return;
    event.preventDefault();
    const limits = bounds();
    setOffset(
      event.key === 'Escape'
        ? { x: 0, y: 0 }
        : {
            x: Math.max(
              limits.left,
              Math.min(
                limits.right,
                displayOffset.x +
                  (event.key === 'ArrowRight'
                    ? 10
                    : event.key === 'ArrowLeft'
                      ? -10
                      : 0),
              ),
            ),
            y: Math.max(
              limits.top,
              Math.min(
                limits.bottom,
                displayOffset.y +
                  (event.key === 'ArrowDown'
                    ? 10
                    : event.key === 'ArrowUp'
                      ? -10
                      : 0),
              ),
            ),
          },
    );
  }
  return (
    <Translate>
      {
        <article
          ref={node}
          className={`skill-sticky sticky-${skill.color}${expanded ? ' is-expanded' : ''}`}
          style={
            {
              '--note-x': `${displayOffset.x}px`,
              '--note-y': `${displayOffset.y}px`,
            } as CSSProperties
          }
        >
          <button
            className="sticky-grip"
            onPointerDown={begin}
            onPointerMove={move}
            onPointerUp={() => {
              drag.current = null;
            }}
            onPointerCancel={() => {
              drag.current = null;
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
            onKeyDown={keys}
            aria-label={`拖动${skill.title}便签；方向键移动，Escape 复位`}
          >
            <span className="sticky-pin" aria-hidden="true" />
            <GripHorizontal size={19} />
          </button>
          <span className="sticky-paper-layer" aria-hidden="true" />
          <span className="sticky-category">{skill.en}</span>
          <h3>{skill.title}</h3>
          <ul>
            {skill.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          {software[skill.id] && (
            <div className="software-stickers" aria-label="相关软件">
              {software[skill.id].map((brand) => (
                <a
                  href={brand.url}
                  key={brand.name}
                  className={`software-sticker${brand.wide ? ' wide-logo' : ''}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={brand.name}
                >
                  <img
                    src={`/assets/software/${brand.image}`}
                    alt={brand.name}
                    width={brand.wide ? 95 : 32}
                    height={32}
                    loading="lazy"
                  />
                  {!brand.wide && <span>{brand.name}</span>}
                </a>
              ))}
            </div>
          )}
          <button
            className="sticky-more"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={`skill-${skill.id}`}
          >
            {expanded ? '收起应用' : '我把它用在哪里'}
            <ArrowUpRight size={15} />
          </button>
          {expanded && (
            <div className="sticky-application" id={`skill-${skill.id}`}>
              <p>{skill.note}</p>
              <a href={skill.link}>
                {skill.label}
                <ArrowUpRight size={14} />
              </a>
            </div>
          )}
        </article>
      }
    </Translate>
  );
}
export function SkillsBoard() {
  const [reset, setReset] = useState(0);
  return (
    <Translate>
      {
        <section className="section skills-section" id="skills">
          <div className="personal-section-heading">
            <div>
              <span className="eyebrow">MY TOOLBOX / ALWAYS IN USE</span>
              <h2>
                把能力，<em>贴在这里。</em>
              </h2>
            </div>
            <p>
              研究、设计、动手实现。
              <br />
              让不同的方法，在同一个问题里相遇。
            </p>
          </div>
          <div className="skills-board">
            <div className="board-label">
              <Sparkles size={20} />
              <span>JUNYU&apos;S WORKING NOTES</span>
              <span>05 NOTES</span>
            </div>
            <div className="sticky-grid">
              {skills.map((skill) => (
                <SkillNote key={`${skill.id}-${reset}`} skill={skill} />
              ))}
            </div>
            <div className="board-bottom">
              <span>拖动便签 · 点击查看实际应用</span>
              <button onClick={() => setReset((n) => n + 1)}>
                <RotateCcw size={15} />
                重新整理
              </button>
            </div>
          </div>
          <p className="software-attribution">
            软件标识仅用于说明使用的工具。Audacity® 标识归原权利人所有（
            <a href="/assets/software/GPL-2.0.txt">图标许可</a>）；Matplotlib 是
            NumFOCUS 的商标，本网站与其无关联或背书关系（
            <a href="/assets/software/matplotlib-LICENSE.txt">许可</a>）。
          </p>
        </section>
      }
    </Translate>
  );
}

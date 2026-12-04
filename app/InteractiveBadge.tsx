'use client';
import { Translate } from './SitePreferences';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeftRight, Move, RotateCcw, Sparkles } from 'lucide-react';
import {
  badgeAtRest,
  clamp,
  constrainPull,
  fitBadge,
  restingBadge,
  stepBadge,
  strapPath,
} from './badge-physics';

export function InteractiveBadge({ preview = false }: { preview?: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLButtonElement>(null);
  const rope = useRef<SVGGElement>(null);
  const controls = useRef({
    reset: () => {},
    nudge: (_x: number, _y: number) => {},
  });
  const id = useId();

  useEffect(() => {
    if (preview || !surface.current || !card.current) return;
    const area = surface.current;
    const button = card.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motion = restingBadge();
    let target = { x: 0, y: 0, angle: 0 };
    let unit = area.clientWidth / 400;
    let viewport = { left: -1000, right: 2000 };
    let raf = 0;
    let previous = 0;
    let visible = false;
    let disposed = false;
    let arrived = false;
    let pointer: {
      id: number;
      sx: number;
      sy: number;
      bx: number;
      by: number;
      moved: boolean;
    } | null = null;
    const draw = () => {
      motion = fitBadge(motion, viewport.left, viewport.right);
      button.style.transform = `translate3d(${motion.x * unit}px,${motion.y * unit}px,0) rotate(${motion.angle - 3}deg)`;
      button.style.setProperty(
        '--card-elevation',
        String(Math.min(1, (Math.abs(motion.x) + Math.max(0, motion.y)) / 100)),
      );
      rope.current
        ?.querySelectorAll('path')
        .forEach((path) => path.setAttribute('d', strapPath(motion)));
    };
    const tick = (now: number) => {
      if (disposed) return;
      motion = stepBadge(
        motion,
        previous ? (now - previous) / 1000 : 1 / 60,
        target,
        !!pointer,
      );
      previous = now;
      draw();
      if (pointer || !badgeAtRest(motion)) raf = requestAnimationFrame(tick);
      else {
        motion = restingBadge();
        draw();
        raf = 0;
        previous = 0;
      }
    };
    const animate = () => {
      if (!raf) {
        previous = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const release = () => {
      if (!pointer) return;
      const pointerId = pointer.id;
      pointer = null;
      setDragging(false);
      target = { x: 0, y: 0, angle: 0 };
      if (button.hasPointerCapture(pointerId))
        button.releasePointerCapture(pointerId);
      if (reduced.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
        motion = restingBadge();
        draw();
      } else animate();
    };
    const reset = () => {
      release();
      cancelAnimationFrame(raf);
      raf = 0;
      previous = 0;
      target = { x: 0, y: 0, angle: 0 };
      motion = restingBadge();
      draw();
      setFlipped(false);
    };
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || pointer) return;
      event.preventDefault();
      button.focus({ preventScroll: true });
      pointer = {
        id: event.pointerId,
        sx: event.clientX,
        sy: event.clientY,
        bx: motion.x,
        by: motion.y,
        moved: false,
      };
      target = { x: motion.x, y: motion.y, angle: motion.angle };
      button.setPointerCapture(event.pointerId);
      setDragging(true);
    };
    const move = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const dx = event.clientX - pointer.sx;
      const dy = event.clientY - pointer.sy;
      if (Math.hypot(dx, dy) > 7) pointer.moved = true;
      if (!pointer.moved) return;
      event.preventDefault();
      const pulled = constrainPull(
        pointer.bx + dx / unit,
        pointer.by + dy / unit,
      );
      target = fitBadge(
        { ...restingBadge(), ...pulled, angle: clamp(-pulled.x * 0.06, -8, 8) },
        viewport.left,
        viewport.right,
      );
      if (reduced.matches) {
        motion = { ...restingBadge(), ...target };
        draw();
      } else animate();
    };
    const up = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const isClick = !pointer.moved;
      release();
      if (isClick) setFlipped((value) => !value);
    };
    const measure = () => {
      const rect = area.getBoundingClientRect();
      unit = rect.width / 400 || 1;
      viewport = {
        left: (12 - rect.left) / unit,
        right: (document.documentElement.clientWidth - 12 - rect.left) / unit,
      };
      draw();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(area);
    const welcome = () => {
      if (
        !visible ||
        arrived ||
        reduced.matches ||
        document.documentElement.dataset.cinemaBusy
      )
        return;
      arrived = true;
      motion = { ...restingBadge(), vx: 40, va: 18 };
      animate();
    };
    const visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        welcome();
      },
      { threshold: 0.35 },
    );
    visibility.observe(area);
    let cinemaWasBusy = !!document.documentElement.dataset.cinemaBusy;
    const syncIntro = () => {
      const busy = !!document.documentElement.dataset.cinemaBusy;
      if (busy && !cinemaWasBusy) {
        reset();
        arrived = false;
      }
      cinemaWasBusy = busy;
      if (!busy) welcome();
    };
    const intro = new MutationObserver(syncIntro);
    intro.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-cinema-busy'],
    });
    controls.current = {
      reset,
      nudge: (x, y) => {
        if (reduced.matches) return;
        motion.vx += x * 4;
        motion.vy += y * 4;
        motion.va += x * 0.6;
        animate();
      },
    };
    const preference = () => {
      if (reduced.matches) reset();
    };
    button.addEventListener('pointerdown', down);
    button.addEventListener('pointermove', move);
    button.addEventListener('pointerup', up);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
    window.addEventListener('blur', release);
    reduced.addEventListener('change', preference);
    measure();
    return () => {
      disposed = true;
      if (pointer && button.hasPointerCapture(pointer.id))
        button.releasePointerCapture(pointer.id);
      pointer = null;
      cancelAnimationFrame(raf);
      resize.disconnect();
      visibility.disconnect();
      intro.disconnect();
      button.removeEventListener('pointerdown', down);
      button.removeEventListener('pointermove', move);
      button.removeEventListener('pointerup', up);
      button.removeEventListener('pointercancel', release);
      button.removeEventListener('lostpointercapture', release);
      window.removeEventListener('blur', release);
      reduced.removeEventListener('change', preference);
    };
  }, [preview]);

  return (
    <Translate>
      {
        <div className="badge-playground" data-dragging={dragging}>
          <div className="badge-stage" ref={surface}>
            <svg
              className="badge-lanyard"
              viewBox="0 0 400 740"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id={`${id}-weave`}
                  width="4"
                  height="4"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="4" height="4" fill="#202729" />
                  <path
                    d="M0 0L4 4M-1 3L1 5M3-1L5 1"
                    stroke="#87908a"
                    strokeWidth="0.6"
                    opacity="0.38"
                  />
                </pattern>
              </defs>
              <g ref={rope} fill="none" strokeLinecap="round">
                <path
                  d={strapPath(restingBadge())}
                  stroke="#090e12"
                  strokeWidth="32"
                />
                <path
                  d={strapPath(restingBadge())}
                  stroke="#6c7269"
                  strokeWidth="28"
                />
                <path
                  d={strapPath(restingBadge())}
                  stroke={`url(#${id}-weave)`}
                  strokeWidth="25"
                />
                <path
                  d={strapPath(restingBadge())}
                  stroke="#c2c8c0"
                  strokeWidth="0.6"
                  strokeDasharray="3 8"
                  opacity="0.3"
                />
              </g>
            </svg>
            <button
              ref={card}
              type="button"
              className="badge-body"
              disabled={preview}
              aria-label={
                flipped
                  ? '工卡背面，点击翻回正面'
                  : '周珺瑜的工卡，点击查看背面'
              }
              aria-pressed={flipped}
              aria-describedby={`${id}-hint`}
              onClick={(event) => {
                if (event.detail === 0) setFlipped((value) => !value);
              }}
              onKeyDown={(event) => {
                const directions: Record<string, [number, number]> = {
                  ArrowLeft: [-55, 0],
                  ArrowRight: [55, 0],
                  ArrowUp: [0, -40],
                  ArrowDown: [0, 40],
                };
                if (directions[event.key]) {
                  event.preventDefault();
                  controls.current.nudge(...directions[event.key]);
                }
                if (event.key === 'Escape') {
                  event.preventDefault();
                  controls.current.reset();
                }
              }}
            >
              <span className="badge-turn" data-flipped={flipped}>
                <span className="badge-face badge-front" aria-hidden={flipped}>
                  <img
                    className="badge-holder-material"
                    src="/assets/badge-holder.webp"
                    alt=""
                    width="1024"
                    height="1536"
                    draggable="false"
                  />
                  <span className="badge-insert badge-front-print">
                    <span className="badge-print-top">
                      <b>001</b>
                      <span>
                        CREATOR
                        <br />
                        ACCESS PASS
                      </span>
                    </span>
                    <span className="badge-portrait-sticker">
                      <img
                        src="/assets/portrait.jpg"
                        alt=""
                        width="205"
                        height="274"
                        draggable="false"
                      />
                    </span>
                    <span className="badge-curious-sticker">
                      <Sparkles />
                      <span>
                        STAY
                        <br />
                        CURIOUS
                      </span>
                    </span>
                    <span className="badge-welcome">HELLO!</span>
                    <span className="badge-welcome-strip">
                      ↗ 欢迎来到我的创作现场
                    </span>
                    <span className="badge-nameplate">
                      <strong>
                        周珺瑜 <span>JUNYU ZHOU</span>
                      </strong>
                      <span>
                        AI PRODUCT & DESIGN <b>✳</b>
                      </span>
                    </span>
                  </span>
                  <span className="badge-laminate" />
                </span>
                <span className="badge-face badge-back" aria-hidden={!flipped}>
                  <img
                    className="badge-holder-material"
                    src="/assets/badge-holder.webp"
                    alt=""
                    width="1024"
                    height="1536"
                    draggable="false"
                  />
                  <span className="badge-insert badge-back-print">
                    <span className="badge-back-head">
                      THE OTHER SIDE<span>JY / 026</span>
                    </span>
                    <strong className="badge-back-name">
                      周珺瑜<span>Junyu Zhou</span>
                    </strong>
                    <span className="badge-back-line">
                      <small>EDUCATION / 01</small>
                      <b>中国科学技术大学</b>
                      <span>
                        科技传播 · 保送
                        <br />
                        2025.09 — 2028.06
                      </span>
                    </span>
                    <span className="badge-back-line">
                      <small>EDUCATION / 02</small>
                      <b>南京师范大学</b>
                      <span>
                        人机交互
                        <br />
                        2021.09 — 2025.06
                      </span>
                    </span>
                    <span className="badge-back-email">373483751@qq.com</span>
                    <span className="badge-back-barcode" aria-hidden="true" />
                    <span className="badge-back-motto">
                      为真实的社会需求而设计。
                    </span>
                  </span>
                  <span className="badge-laminate" />
                </span>
              </span>
            </button>
          </div>
          <div className="badge-interaction-row" inert={preview}>
            <span id={`${id}-hint`}>
              <Move size={14} />
              拖动 · 松手回摆
            </span>
            <button
              onClick={() => setFlipped((value) => !value)}
              aria-label="翻转工卡"
            >
              <ArrowLeftRight size={15} />
              翻面
            </button>
            <button
              onClick={() => controls.current.reset()}
              aria-label="将工卡复位至正面"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>
      }
    </Translate>
  );
}

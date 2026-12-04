'use client';
import { Translate } from './SitePreferences';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, RotateCcw, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { AboutSection } from './AboutSection';
import { cameraFrame, INTRO, SCREEN, clamp01 } from './camera-motion';

type Phase = 'boot' | 'reveal' | 'hold' | 'entering' | 'landing' | 'ready';
const activePhase = (phase: Phase) => phase !== 'ready';

export function CinematicHero({
  onActiveChange,
}: {
  onActiveChange: (active: boolean) => void;
}) {
  const [phase, setPhase] = useState<Phase>('boot');
  const [bootProgress, setBootProgress] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const portal = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<Phase>('boot');
  const frame = useRef(0);
  const sequence = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallback = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentProgress = useRef(0);
  const dimensions = useRef({ width: 1440, height: 900 });
  const actions = useRef({ play: () => {}, enter: () => {}, skip: () => {} });

  const changePhase = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
    document.documentElement.dataset.cinemaPhase = next;
    if (activePhase(next)) document.documentElement.dataset.cinemaBusy = 'true';
    else delete document.documentElement.dataset.cinemaBusy;
  }, []);

  const draw = useCallback((progress: number) => {
    currentProgress.current = progress;
    if (!device.current || !portal.current || !stage.current) return;
    const { width: vw, height: vh } = dimensions.current;
    const view = cameraFrame(vw, vh, progress);
    device.current.style.width = `${view.width}px`;
    device.current.style.height = `${view.height}px`;
    device.current.style.transform = `translate3d(${view.x}px,${view.y}px,0) scale(${view.scale})`;
    device.current.style.setProperty(
      '--page-opacity',
      String(view.pageOpacity),
    );
    device.current.style.setProperty(
      '--light-opacity',
      String(view.lightOpacity),
    );
    device.current.style.setProperty(
      '--hello-opacity',
      String(view.helloOpacity),
    );
    portal.current.style.width = `${vw}px`;
    portal.current.style.height = `${vh}px`;
    portal.current.style.transform = `translate(-50%,-50%) scale(${view.pageScale})`;
    stage.current.style.setProperty('--travel', String(progress));
  }, []);

  useEffect(() => onActiveChange(activePhase(phase)), [phase, onActiveChange]);

  useEffect(() => {
    let disposed = false;
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    const root = document.documentElement;
    const measure = () => {
      dimensions.current = {
        width: stage.current?.clientWidth || root.clientWidth,
        height: stage.current?.clientHeight || window.innerHeight,
      };
      draw(currentProgress.current);
    };
    const jump = (top: number) => {
      const old = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo({ top, behavior: 'instant' });
      root.style.scrollBehavior = old;
    };
    const cancel = () => {
      sequence.current += 1;
      cancelAnimationFrame(frame.current);
      if (timer.current) clearTimeout(timer.current);
      if (fallback.current) clearTimeout(fallback.current);
    };
    const focusAbout = () =>
      requestAnimationFrame(() => {
        if (!disposed)
          document
            .getElementById('about-heading')
            ?.focus({ preventScroll: true });
      });
    const settle = (goInside: boolean) => {
      cancel();
      changePhase('ready');
      onActiveChange(false);
      if (goInside) {
        const about = document.getElementById('about');
        if (about) jump(about.getBoundingClientRect().top + window.scrollY);
        focusAbout();
      }
      draw(0);
    };
    const land = () => {
      changePhase('landing');
      const about = document.getElementById('about');
      if (about) jump(about.getBoundingClientRect().top + window.scrollY);
      root.dataset.cinemaArrival = 'true';
      timer.current = setTimeout(() => settle(true), INTRO.landing);
    };
    const travel = () => {
      if (phaseRef.current === 'entering' || phaseRef.current === 'landing')
        return;
      if (
        motionPreference.matches ||
        !picture.current?.complete ||
        !picture.current.naturalWidth
      ) {
        settle(true);
        return;
      }
      cancel();
      delete root.dataset.cinemaArrival;
      changePhase('entering');
      jump(0);
      measure();
      const id = sequence.current;
      const start = performance.now();
      fallback.current = setTimeout(() => settle(true), INTRO.travel + 3000);
      const tick = (now: number) => {
        if (disposed || id !== sequence.current) return;
        const progress = clamp01((now - start) / INTRO.travel);
        draw(progress);
        if (progress < 1) frame.current = requestAnimationFrame(tick);
        else land();
      };
      frame.current = requestAnimationFrame(tick);
    };
    const play = () => {
      if (motionPreference.matches) {
        settle(false);
        return;
      }
      cancel();
      delete root.dataset.cinemaArrival;
      changePhase('boot');
      setBootProgress(0);
      jump(0);
      measure();
      draw(0);
      const id = sequence.current;
      const start = performance.now();
      const approachAt = INTRO.boot + INTRO.reveal + INTRO.hold;
      fallback.current = setTimeout(
        () => settle(true),
        approachAt + INTRO.travel + 3500,
      );
      const tick = (now: number) => {
        if (disposed || id !== sequence.current) return;
        const time = now - start;
        setBootProgress(
          Math.round(Math.min(100, (time / (INTRO.boot - 450)) * 100)),
        );
        if (time >= approachAt) {
          travel();
          return;
        }
        if (time >= INTRO.boot + INTRO.reveal && phaseRef.current !== 'hold')
          changePhase('hold');
        else if (
          time >= INTRO.boot &&
          time < INTRO.boot + INTRO.reveal &&
          phaseRef.current !== 'reveal'
        )
          changePhase('reveal');
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    };
    actions.current = { play, enter: travel, skip: () => settle(true) };
    measure();
    if (
      motionPreference.matches ||
      (window.location.hash && window.location.hash !== '#home')
    ) {
      settle(false);
      const destination = window.location.hash.slice(1);
      if (destination) {
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (!disposed)
              document
                .getElementById(destination)
                ?.scrollIntoView({ behavior: 'instant' });
          }),
        );
      }
    } else play();
    const resize = () => measure();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activePhase(phaseRef.current)) {
        event.preventDefault();
        settle(true);
      }
    };
    const wheel = (event: WheelEvent) => {
      if (
        phaseRef.current === 'ready' &&
        window.scrollY < 24 &&
        event.deltaY > 8 &&
        !motionPreference.matches
      ) {
        event.preventDefault();
        travel();
      }
    };
    const motionChanged = () => {
      if (motionPreference.matches) settle(activePhase(phaseRef.current));
    };
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', key);
    window.addEventListener('wheel', wheel, { passive: false });
    motionPreference.addEventListener('change', motionChanged);
    return () => {
      disposed = true;
      cancel();
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', key);
      window.removeEventListener('wheel', wheel);
      motionPreference.removeEventListener('change', motionChanged);
      delete root.dataset.cinemaBusy;
      delete root.dataset.cinemaPhase;
      delete root.dataset.cinemaArrival;
    };
  }, [draw, changePhase, onActiveChange]);

  const busy = activePhase(phase);
  return (
    <Translate>
      {
        <section className="hero cinematic-hero" id="home" data-phase={phase}>
          <noscript>
            <style>
              {
                '.cinematic-hero{display:none!important}.site-header{opacity:1!important}'
              }
            </style>
          </noscript>
          <div ref={stage} className="cinematic-stage">
            <div className="cinema-sky" />
            <div className="hero-meta cinema-scenery">
              <span>周珺瑜 · CHASE ZHOU</span>
              <span>AI PRODUCT · INTERACTION · RESEARCH</span>
            </div>
            <div className="hero-title cinema-scenery" aria-hidden="true">
              PORTFOLIO
            </div>
            <div className="hero-intro cinema-scenery">
              <span className="eyebrow">A CURIOUS MIND, ALWAYS MAKING.</span>
              <h1>
                Junyu Zhou<span data-no-translate>周珺瑜</span>
              </h1>
              <p>从人机交互出发，连接 AI、产品与设计。</p>
            </div>
            <div ref={device} className="camera-device">
              <img
                ref={picture}
                src="/assets/hero-computer.webp"
                width={1536}
                height={1024}
                fetchPriority="high"
                alt="花草浮岛上的复古电脑；镜头将从屏幕进入个人档案"
                onError={() => actions.current.skip()}
              />
              <div
                className="screen-portal"
                style={{
                  left: `${SCREEN.left * 100}%`,
                  top: `${SCREEN.top * 100}%`,
                  width: `${SCREEN.width * 100}%`,
                  height: `${SCREEN.height * 100}%`,
                }}
                aria-hidden="true"
                inert
              >
                <span className="portal-hello">
                  hello<span>_</span>
                </span>
                <div className="portal-light" />
                <div className="portal-backdrop" />
                <div ref={portal} className="portal-preview">
                  <AboutSection preview />
                </div>
                <div className="glass-reflection" />
              </div>
              <button
                className="screen-hit"
                type="button"
                disabled={busy}
                style={{
                  left: `${SCREEN.left * 100}%`,
                  top: `${SCREEN.top * 100}%`,
                  width: `${SCREEN.width * 100}%`,
                  height: `${SCREEN.height * 100}%`,
                }}
                onClick={() => actions.current.enter()}
                aria-label="进入电脑屏幕，查看个人档案"
              />
            </div>
            <div className="hero-floor" aria-hidden="true" />
            <div className="scene-actions" inert={busy}>
              <button
                className="replay-intro"
                onClick={() => actions.current.play()}
              >
                <RotateCcw size={15} />
                <span>重播开场</span>
              </button>
              <button
                className="enter-world"
                onClick={() => actions.current.enter()}
              >
                <span>进入我的个人空间</span>
                <ArrowDown size={16} />
              </button>
              <span className="scroll-cue">SCROLL TO ENTER</span>
            </div>
            <div className="hero-bottom cinema-scenery">
              <span>中国科学技术大学 · 科技传播</span>
              <span>SELECTED WORK / 2023—2026</span>
            </div>
            {phase === 'boot' || phase === 'reveal' ? (
              <div
                className="boot-overlay"
                role="region"
                aria-label="网站开场动画"
              >
                <div className="boot-glass">
                  <div className="boot-top">
                    <span>
                      JY / OS <i>2026.09</i>
                    </span>
                    <span>CREATIVE SPACE · VOL. 01</span>
                  </div>
                  <div className="boot-greeting">
                    <svg
                      className="boot-handwriting"
                      viewBox="0 0 440 210"
                      role="img"
                      aria-label="hello."
                    >
                      <path
                        pathLength="1"
                        d="M 27 159 C 51 157 102 56 90 30 C 78 5 40 64 48 118 L 40 174 C 58 133 80 107 92 116 C 106 126 72 170 89 174 C 98 177 109 164 120 150 C 143 137 153 121 143 117 C 129 109 108 132 108 149 C 108 178 145 183 177 143 C 209 103 244 34 230 20 C 214 5 171 91 167 139 C 162 192 207 181 242 137 C 273 97 301 34 287 19 C 272 5 234 81 231 133 C 226 187 268 184 298 151 C 319 130 344 107 354 119 C 369 138 337 183 316 176 C 290 168 300 135 315 120 C 332 100 355 113 356 134 C 361 148 375 144 388 133"
                      />
                      <path
                        className="hello-period"
                        pathLength="1"
                        d="M 397 174 L 398 173"
                      />
                    </svg>
                    <p>WELCOME TO JUNYU'S WORLD</p>
                  </div>
                  <div className="boot-bottom">
                    <div>
                      <span>OPENING SEQUENCE</span>
                      <span>{String(bootProgress).padStart(2, '0')}%</span>
                    </div>
                    <Progress
                      value={bootProgress}
                      max={100}
                      aria-label="开场动画进度"
                      className="boot-progress"
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          {busy && (
            <div
              className={`cinema-controls ${phase === 'boot' ? 'over-boot' : ''}`}
            >
              <span>
                {phase === 'boot'
                  ? '01 / HELLO'
                  : phase === 'reveal' || phase === 'hold'
                    ? '02 / MY WORLD'
                    : '03 / STEP INSIDE'}
              </span>
              <button onClick={() => actions.current.skip()}>
                <span>跳过片头</span>
                <X size={14} />
              </button>
            </div>
          )}
          <div className="cinema-announcement" role="status" aria-live="polite">
            {phase === 'boot'
              ? '正在播放开场动画，可按 Escape 跳过。'
              : phase === 'entering'
                ? '镜头正在进入个人空间。'
                : ''}
          </div>
        </section>
      }
    </Translate>
  );
}

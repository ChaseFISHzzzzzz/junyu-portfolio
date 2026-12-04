'use client';

import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ReactElement,
} from 'react';
import { Music2, Pause, Languages } from 'lucide-react';
import english from './english-copy.json';

type Locale = 'zh' | 'en';
const copy: Record<string, string> = english;
const phrases = Object.keys(copy)
  .filter((key) => /[\u3400-\u9fff]/.test(key))
  .sort((a, b) => b.length - a.length);
const phrasePattern = new RegExp(
  phrases.map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'g',
);

export function translateText(text: string, locale: Locale) {
  if (locale === 'zh' || !/[\u3400-\u9fff]/.test(text)) return text;
  const key = text.replace(/\s+/g, ' ').trim();
  const translated =
    copy[key] ?? key.replace(phrasePattern, (match) => copy[match]);
  return `${/^\s/.test(text) ? ' ' : ''}${translated}${/\s$/.test(text) ? ' ' : ''}`;
}

const Preferences = createContext({
  locale: 'zh' as Locale,
  switchLocale: () => {},
  playing: false,
  toggleMusic: () => {},
  audioError: '',
});

// An original, quiet eight-bar instrumental loop with browser-policy-aware playback.
function createSoundtrack(onStateChange: (running: boolean) => void) {
  const context = new AudioContext();
  context.onstatechange = () => onStateChange(context.state === 'running');
  const master = context.createGain();
  master.gain.value = 0.32;
  const limiter = context.createDynamicsCompressor();
  limiter.threshold.value = -18;
  limiter.ratio.value = 4;
  master.connect(limiter).connect(context.destination);
  const delay = context.createDelay(2);
  delay.delayTime.value = 0.42;
  const echo = context.createGain();
  echo.gain.value = 0.14;
  delay.connect(echo).connect(master);
  const beat = 60 / 76;
  const chords = [
    [48, 55, 60, 64],
    [45, 52, 57, 60],
    [41, 48, 53, 57],
    [43, 50, 55, 59],
  ];
  const melody = [
    72,
    76,
    79,
    76,
    74,
    72,
    67,
    null,
    69,
    72,
    76,
    72,
    71,
    69,
    64,
    null,
    65,
    69,
    72,
    76,
    74,
    72,
    69,
    null,
    67,
    71,
    74,
    79,
    76,
    74,
    71,
    null,
  ];
  const note = (
    midi: number,
    at: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
  ) => {
    const voice = context.createOscillator();
    const envelope = context.createGain();
    voice.type = type;
    voice.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(volume, at + 0.035);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    voice.connect(envelope);
    envelope.connect(master);
    envelope.connect(delay);
    voice.start(at);
    voice.stop(at + duration + 0.05);
    voice.onended = () => {
      voice.disconnect();
      envelope.disconnect();
    };
  };
  let step = 0;
  let next = context.currentTime + 0.12;
  const schedule = () => {
    if (context.state !== 'running') return;
    while (next < context.currentTime + 0.7) {
      const index = step % melody.length;
      if (index % 8 === 0) {
        const chord = chords[Math.floor(index / 8)];
        chord.forEach((pitch, i) =>
          note(pitch, next + i * 0.045, beat * 6, 0.07),
        );
      }
      const pitch = melody[index];
      if (pitch !== null) {
        note(pitch, next, beat * 2.1, 0.18);
        note(pitch + 12, next, beat * 0.75, 0.028);
      }
      next += beat;
      step++;
    }
  };
  const timer = window.setInterval(schedule, 180);
  return {
    isRunning: () => context.state === 'running',
    async play() {
      await context.resume();
      schedule();
    },
    async pause() {
      await context.suspend();
    },
    close() {
      clearInterval(timer);
      context.onstatechange = null;
      void context.close();
    },
  };
}

export function SitePreferences({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('zh');
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState('');
  const engine = useRef<ReturnType<typeof createSoundtrack> | null>(null);
  const wantsMusic = useRef(true);
  useEffect(() => {
    let active = true;
    try {
      if (localStorage.getItem('junyu-language') === 'en') setLocale('en');
      wantsMusic.current = localStorage.getItem('junyu-music') !== 'off';
    } catch {
      /* Storage may be disabled. */
    }
    let soundtrack: ReturnType<typeof createSoundtrack>;
    try {
      soundtrack = createSoundtrack((running) => {
        if (!active) return;
        // A delayed autoplay promise must never override a later pause.
        if (running && !wantsMusic.current) {
          void soundtrack.pause().catch(() => {});
          setPlaying(false);
          return;
        }
        setPlaying(running);
        if (running) setAudioError('');
      });
      engine.current = soundtrack;
    } catch {
      // The manual control remains available to report unsupported audio.
      return;
    }
    const tryAutoplay = (event?: Event) => {
      if (!wantsMusic.current || soundtrack.isRunning()) return;
      // Let the music button handle its own click, without double-toggling.
      if (
        event?.target instanceof Element &&
        event.target.closest('.music-toggle')
      )
        return;
      // Browsers may keep resume() pending until a trusted gesture. Do not lock it.
      void soundtrack.play().catch(() => {});
    };
    if (wantsMusic.current) {
      setPlaying(soundtrack.isRunning());
      tryAutoplay();
    } else {
      setPlaying(false);
      void soundtrack.pause().catch(() => {});
    }
    document.addEventListener('pointerdown', tryAutoplay, { passive: true });
    document.addEventListener('pointerup', tryAutoplay, { passive: true });
    document.addEventListener('click', tryAutoplay);
    document.addEventListener('keydown', tryAutoplay);
    return () => {
      active = false;
      document.removeEventListener('pointerdown', tryAutoplay);
      document.removeEventListener('pointerup', tryAutoplay);
      document.removeEventListener('click', tryAutoplay);
      document.removeEventListener('keydown', tryAutoplay);
      soundtrack.close();
      if (engine.current === soundtrack) engine.current = null;
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [locale]);
  const switchLocale = () => {
    const next = locale === 'zh' ? 'en' : 'zh';
    setLocale(next);
    try {
      localStorage.setItem('junyu-language', next);
    } catch {
      /* Switching still works without storage. */
    }
  };
  const toggleMusic = async () => {
    const soundtrack = engine.current;
    const shouldPlay = !soundtrack?.isRunning();
    wantsMusic.current = shouldPlay;
    try {
      localStorage.setItem('junyu-music', shouldPlay ? 'on' : 'off');
    } catch {
      /* Playback still works without storage. */
    }
    if (!shouldPlay) setPlaying(false);
    try {
      if (!soundtrack) throw new Error('Audio unavailable');
      if (shouldPlay) await soundtrack.play();
      else await soundtrack.pause();
      setAudioError('');
    } catch {
      setAudioError(
        locale === 'zh'
          ? '音乐暂时无法播放，请再试一次。'
          : 'Audio is unavailable. Please try again.',
      );
    }
  };
  return (
    <Preferences.Provider
      value={{ locale, switchLocale, playing, toggleMusic, audioError }}
    >
      {children}
    </Preferences.Provider>
  );
}

function translateNode(node: ReactNode, locale: Locale): ReactNode {
  if (typeof node === 'string') return translateText(node, locale);
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<Record<string, unknown>>;
  if (element.props['data-no-translate'] !== undefined) return element;
  const props: Record<string, unknown> = {};
  for (const attr of [
    'aria-label',
    'title',
    'alt',
    'placeholder',
    'download',
  ]) {
    if (typeof element.props[attr] === 'string')
      props[attr] = translateText(element.props[attr], locale);
  }
  if (element.props.children !== undefined)
    props.children = Children.map(
      element.props.children as ReactNode,
      (child) => translateNode(child, locale),
    );
  return cloneElement(element, props);
}

// Translate authored React nodes without modifying or replacing DOM nodes.
export function Translate({ children }: { children: ReactNode }) {
  const { locale } = useContext(Preferences);
  return <>{Children.map(children, (child) => translateNode(child, locale))}</>;
}

export function SiteControls() {
  const { locale, switchLocale, playing, toggleMusic, audioError } =
    useContext(Preferences);
  return (
    <div className="site-controls" data-no-translate>
      <button
        type="button"
        className="language-toggle"
        onClick={switchLocale}
        aria-label={locale === 'zh' ? 'Switch to English' : '切换到中文'}
        title={locale === 'zh' ? 'Switch to English' : '切换到中文'}
      >
        <Languages size={15} />
        <span>
          <b className={locale === 'zh' ? 'selected' : ''}>中</b>
          <i>/</i>
          <b className={locale === 'en' ? 'selected' : ''}>EN</b>
        </span>
      </button>
      <button
        type="button"
        className={`music-toggle${playing ? ' is-playing' : ''}`}
        onClick={toggleMusic}
        aria-pressed={playing}
        aria-label={
          locale === 'zh'
            ? playing
              ? '暂停背景音乐'
              : '播放背景音乐'
            : playing
              ? 'Pause background music'
              : 'Play background music'
        }
        title={
          locale === 'zh'
            ? '原创轻音乐 · 76 BPM'
            : 'Original instrumental · 76 BPM'
        }
      >
        {playing ? <Pause size={15} /> : <Music2 size={15} />}
        <span className="music-label">
          {locale === 'zh' ? '音乐' : 'Music'}
        </span>
        <span className="music-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <span className="sr-only" role="status">
        {audioError}
      </span>
    </div>
  );
}

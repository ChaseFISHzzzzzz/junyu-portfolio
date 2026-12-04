'use client';
import { Translate } from './SitePreferences';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';

const recordings = [
  {
    id: 'combat',
    title: '血月幸存者',
    subtitle: '横版战斗 · 完整录屏',
    duration: '00:30',
    src: '/videos/tencent-combat.mp4',
    poster: '/assets/tencent-combat.webp',
  },
  {
    id: 'forest',
    title: '绘本节奏',
    subtitle: '森林音游 · 完整录屏',
    duration: '00:40',
    src: '/videos/tencent-forest.mp4',
    poster: '/assets/tencent-forest.webp',
  },
];

export function GameConsole() {
  const [mode, setMode] = useState<'video' | 'game' | 'host'>('video');
  const [recordingIndex, setRecordingIndex] = useState(0);
  const recording = recordings[recordingIndex];
  const [session, setSession] = useState(0);
  return (
    <Translate>
      {
        <div className="game-exhibit" id="tencent-games">
          <div className="game-exhibit-heading">
            <h3>Vibe coding小游戏</h3>
          </div>
          <div className="handheld-console">
            <span className="console-screw screw-tl" aria-hidden="true" />
            <span className="console-screw screw-tr" aria-hidden="true" />
            <span className="console-screw screw-bl" aria-hidden="true" />
            <span className="console-screw screw-br" aria-hidden="true" />
            <div className="console-left">
              <div className="console-power">
                <i /> POWER
              </div>
              <button
                className="console-dpad"
                onClick={() => setMode('game')}
                aria-label="切换到猜图游戏"
              >
                <i />
                <span>✚</span>
              </button>
              <small>PLAY</small>
              <button
                className="console-stick"
                onClick={() => setMode('host')}
                aria-label="切换到 AI 主持人角色展示"
              >
                <i />
              </button>
              <small>CHARACTER</small>
            </div>
            <div className="console-screen-housing">
              <div className="console-screen-label">
                <span>JY PLAY STATION</span>
                <span>COLOR SYSTEM / 026</span>
              </div>
              <div className="console-screen" data-mode={mode}>
                {mode === 'video' ? (
                  <video
                    muted
                    key={`${recording.id}-${session}`}
                    controls
                    playsInline
                    preload="none"
                    poster={recording.poster}
                    aria-label={`${recording.title}完整演示录屏`}
                  >
                    <source src={recording.src} type="video/mp4" />
                    <a href={recording.src}>打开视频</a>
                  </video>
                ) : mode === 'game' ? (
                  <iframe
                    key={`game-${session}`}
                    title="穿越火线看图猜词：互动试玩"
                    src="/games/cf.html"
                    sandbox="allow-scripts"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                ) : (
                  <div className="console-host" key={`host-${session}`}>
                    <span className="host-screen-index">
                      CHARACTER FILE / 02
                    </span>
                    <Image
                      unoptimized
                      src="/assets/onestep-daji.gif"
                      alt="王者来答原型中的妲己角色表情动画"
                      width="512"
                      height="512"
                    />
                    <div>
                      <span>王者来答 · 小妲己竞答场</span>
                      <h4>
                        答对鼓励，
                        <br />
                        答错也有回应。
                      </h4>
                      <p>
                        出题、作答与判定之外，
                        <br />
                        为胜负结果设计不同的情绪反馈。
                      </p>
                      <small>原作品角色动态</small>
                    </div>
                  </div>
                )}
              </div>
              <div className="console-under-screen">
                <span>
                  <i />{' '}
                  {mode === 'video'
                    ? `${recording.title} · 作品实录`
                    : mode === 'game'
                      ? '猜图大挑战 · 穿越火线'
                      : '王者来答 · 主持人角色'}
                </span>
                <span>JUNYU ZHOU</span>
              </div>
            </div>
            <div className="console-right">
              <a
                className="console-action action-a"
                href={
                  mode === 'video'
                    ? recording.src
                    : mode === 'game'
                      ? '/games/cf.html'
                      : '/assets/onestep-daji.gif'
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  mode === 'video'
                    ? '大屏打开当前录屏'
                    : mode === 'game'
                      ? '大屏打开猜图游戏'
                      : '打开角色动画'
                }
              >
                A
              </a>
              <span>OPEN</span>
              <button
                className="console-action action-b"
                onClick={() => setSession((value) => value + 1)}
                aria-label="重新开始当前展示"
              >
                B
              </button>
              <span>RESET</span>
              <div className="console-speaker" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="console-bottom-brand">
              <span>DESIGNED TO BE PLAYED.</span>
              <span>JY / PERSONAL EDITION</span>
            </div>
          </div>
          <fieldset className="game-cartridges" aria-label="选择游戏机展示内容">
            <button
              className={mode === 'video' ? 'is-active' : ''}
              aria-pressed={mode === 'video'}
              onClick={() => setMode('video')}
            >
              <span>01</span>
              <span>
                <strong>游戏作品实录</strong>
                <small>两段完整演示 / 点击播放</small>
              </span>
              <ArrowUpRight size={18} />
            </button>
            <button
              className={mode === 'game' ? 'is-active' : ''}
              aria-pressed={mode === 'game'}
              onClick={() => setMode('game')}
            >
              <span>02</span>
              <span>
                <strong>穿越火线 · 看图猜词</strong>
                <small>互动试玩 / 12 道演示题目</small>
              </span>
              <ArrowUpRight size={18} />
            </button>
            <button
              className={mode === 'host' ? 'is-active' : ''}
              aria-pressed={mode === 'host'}
              onClick={() => setMode('host')}
            >
              <span>03</span>
              <span>
                <strong>王者来答 · 妲己</strong>
                <small>情感问答 / 角色动态</small>
              </span>
              <ArrowUpRight size={18} />
            </button>
          </fieldset>
          {mode === 'video' && (
            <fieldset className="recording-playlist" aria-label="选择作品录屏">
              {recordings.map((item, i) => (
                <button
                  key={item.id}
                  className={i === recordingIndex ? 'is-selected' : ''}
                  aria-pressed={i === recordingIndex}
                  onClick={() => setRecordingIndex(i)}
                >
                  <Image
                    unoptimized
                    src={item.poster}
                    alt=""
                    width="160"
                    height="90"
                    loading="lazy"
                  />
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </span>
                  <time>{item.duration}</time>
                </button>
              ))}
            </fieldset>
          )}
          <div className="game-exhibit-caption">
            <p>
              {mode === 'video'
                ? '精选完整录屏，无音轨；屏幕内播放，按 A 大屏打开。'
                : mode === 'game'
                  ? '可以直接在屏幕里答题；按 A 大屏打开，按 B 重新开始。'
                  : '这段角色动态来自问答原型；胜负安抚与激励是交互设计的一部分。'}
            </p>
            <button onClick={() => setSession((value) => value + 1)}>
              <RotateCcw size={13} /> 重开
            </button>
          </div>
        </div>
      }
    </Translate>
  );
}

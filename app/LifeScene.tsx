'use client';
import { Translate } from './SitePreferences';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, Camera, Music2, Sparkles } from 'lucide-react';

export function LifeScene() {
  const scene = useRef<HTMLDivElement>(null);
  const [sceneVisible, setSceneVisible] = useState(false);
  useEffect(() => {
    const node = scene.current;
    if (!node) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0,
      visible = false;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    const render = () => {
      frame = 0;
      x += (targetX - x) * 0.075;
      y += (targetY - y) * 0.075;
      node.style.setProperty('--look-x', String(x));
      node.style.setProperty('--look-y', String(y));
      if (
        visible &&
        !reduced.matches &&
        (Math.abs(x - targetX) > 0.001 || Math.abs(y - targetY) > 0.001)
      )
        frame = requestAnimationFrame(render);
    };
    const schedule = () => {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(render);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = node.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      schedule();
    };
    const leave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        setSceneVisible(visible);
        if (visible) schedule();
        else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(node);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <Translate>
      {
        <div
          className={`life-scene${sceneVisible ? ' scene-visible' : ''}`}
          ref={scene}
        >
          <div className="scene-topline">
            <span>JUNYU / OFF THE CLOCK</span>
            <span>✳ STILL EXPLORING</span>
          </div>
          <div className="scene-orbit" aria-hidden="true" />
          <div className="scene-word scene-word-one" aria-hidden="true">
            hello
          </div>
          <div className="scene-word scene-word-two" aria-hidden="true">
            world
          </div>
          <div className="scene-shadow" aria-hidden="true" />
          <div className="scene-character-depth">
            <div className="scene-character-float">
              <Image
                unoptimized
                className="scene-character"
                src="/assets/junyu-reach-toy-hands.webp"
                alt="周珺瑜的原创立体潮玩形象，双手伸向镜头，戴银色耳机与相机"
                width="1536"
                height="1024"
                loading="lazy"
              />
            </div>
          </div>
          <div className="scene-token scene-token-camera" aria-hidden="true">
            <Camera size={26} />
            <span>
              COLLECT
              <br />
              MOMENTS
            </span>
          </div>
          <div className="scene-token scene-token-music" aria-hidden="true">
            <Music2 size={30} />
            <span>
              FEEL THE
              <br />
              RHYTHM
            </span>
          </div>
          <div className="scene-note">
            <Sparkles size={18} />
            <p>
              认真做事，
              <br />
              <em>也认真喜欢生活。</em>
            </p>
          </div>
          <a className="scene-discover" href="#life-interests">
            <span>镜头之外，还有这些喜欢</span>
            <ArrowDown size={18} />
          </a>
        </div>
      }
    </Translate>
  );
}

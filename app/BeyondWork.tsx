'use client';
import { Translate } from './SitePreferences';

import Image from 'next/image';
import { useState } from 'react';
import { LifeScene } from './LifeScene';
import {
  Camera,
  Headphones,
  Music2,
  Footprints,
  Mountain,
  Plane,
  Mic2,
  CircleDot,
} from 'lucide-react';
const interests = [
  {
    name: '摄影',
    icon: Camera,
    en: 'PHOTOGRAPHY',
    text: '留住光，也留住当时的感受。',
  },
  {
    name: '古筝',
    icon: Music2,
    en: 'GUZHENG',
    text: '演奏级。把节奏、耐心与表达，放在二十一根弦之间。',
  },
  {
    name: '音乐剧',
    icon: Headphones,
    en: 'MUSICAL THEATRE',
    text: '在故事、舞台和音乐交汇的地方，感受另一种叙事。',
  },
  {
    name: '唱歌',
    icon: Mic2,
    en: 'SINGING',
    text: '除了图像和文字，也用声音表达。',
  },
  {
    name: '羽毛球',
    icon: CircleDot,
    en: 'BADMINTON',
    text: '动起来，让注意力回到眼前的一拍。',
  },
  {
    name: '徒步',
    icon: Mountain,
    en: 'HIKING',
    text: '放慢脚步，去看屏幕之外的世界。',
  },
  {
    name: '旅行',
    icon: Plane,
    en: 'TRAVEL',
    text: '走进不同的风景，也收集不同的观察。',
  },
];
export function BeyondWork() {
  const [active, setActive] = useState(0);
  return (
    <Translate>
      {
        <section className="section beyond-work" id="life">
          <span id="more-about-me" className="legacy-anchor" />
          <div className="personal-section-heading">
            <div>
              <span className="eyebrow">05 / 生活 · OFF THE CLOCK</span>
              <h2>
                如果你还想，
                <br />
                <em>多了解我一点。</em>
              </h2>
            </div>
            <p>
              简历之外的我，
              <br />
              也有很多喜欢的事。
            </p>
          </div>
          <div className="life-studio">
            <LifeScene />
            <div className="life-right" id="life-interests">
              <div className="life-photo-pair">
                <figure className="life-photo life-travel">
                  <Image
                    unoptimized
                    src="/assets/junyu-travel.webp"
                    alt="周珺瑜在蓝天下旅行，迎着阳光眺望"
                    loading="lazy"
                    width="800"
                    height="1073"
                  />
                  <figcaption>
                    <span>01 / INTO THE SUN</span>
                    <Footprints size={18} />
                  </figcaption>
                </figure>
                <figure className="life-photo life-music">
                  <Image
                    unoptimized
                    src="/assets/junyu-spring.webp"
                    alt="周珺瑜戴着耳机站在盛开的粉色花树下"
                    loading="lazy"
                    width="800"
                    height="1100"
                  />
                  <figcaption>
                    <span>02 / SPRING PLAYLIST</span>
                    <Music2 size={18} />
                  </figcaption>
                </figure>
              </div>
              <fieldset className="interest-picker" aria-label="了解我的兴趣">
                {interests.map((interest, i) => {
                  const Icon = interest.icon;
                  return (
                    <button
                      key={interest.name}
                      className={`hobby-sticker hobby-${i}`}
                      aria-pressed={active === i}
                      onClick={() => setActive(i)}
                    >
                      <Icon size={17} />
                      {interest.name}
                      {i === 1 && <small>演奏级</small>}
                    </button>
                  );
                })}
              </fieldset>
            </div>
          </div>
        </section>
      }
    </Translate>
  );
}

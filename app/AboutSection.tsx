'use client';
import { Translate } from './SitePreferences';

import { memo } from 'react';
import { ArrowUpRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import {
  BriefcaseBusiness,
  Rocket,
  Microscope,
  GraduationCap,
  Heart,
} from 'lucide-react';
import { InteractiveBadge } from './InteractiveBadge';

const chapters = [
  {
    label: '实习',
    en: 'IN THE FIELD',
    href: '#experience',
    icon: BriefcaseBusiness,
  },
  { label: '创业', en: 'BUILD SOMETHING', href: '#startup', icon: Rocket },
  { label: '研究', en: 'ASK WHY', href: '#research', icon: Microscope },
  { label: '校园', en: 'GROW TOGETHER', href: '#campus', icon: GraduationCap },
  { label: '生活', en: 'STAY CURIOUS', href: '#life', icon: Heart },
];
export const AboutSection = memo(function AboutSection({
  preview = false,
}: {
  preview?: boolean;
}) {
  return (
    <Translate>
      {
        <section
          className="about-section archive-section"
          id={preview ? undefined : 'about'}
        >
          <div className="archive-desk">
            <div className="archive-tab" aria-hidden="true">
              01 / PERSONAL FILE
            </div>
            <div className="archive-spread">
              <aside className="archive-badge-column">
                <div className="archive-frame" aria-hidden="true">
                  <span>
                    THE PERSON
                    <br />
                    BEHIND THE WORK.
                  </span>
                  <span>EST. 2021 / STILL EXPLORING</span>
                </div>
                <InteractiveBadge preview={preview} />
                <div className="badge-caption">
                  <span>01</span>
                  <p>
                    从人机交互出发，
                    <br />
                    <strong>把好奇心变成作品。</strong>
                  </p>
                </div>
              </aside>
              <div className="archive-page">
                <div className="archive-page-top">
                  <div>
                    <h2
                      id={preview ? undefined : 'about-heading'}
                      tabIndex={preview ? undefined : -1}
                    >
                      ABOUT ME
                    </h2>
                    <p className="archive-role-strip">
                      AI PRODUCT · INTERACTION · RESEARCH
                    </p>
                  </div>
                  <div className="archive-serial">
                    DOSSIER NO. <b>JY–026</b>
                    <i aria-hidden="true" />
                    <span>周珺瑜 / PERSONAL ARCHIVE</span>
                  </div>
                </div>
                <div className="archive-content-grid">
                  <div className="archive-main-copy">
                    <h3 className="paper-title">
                      HI! I'M JUNYU <span>✳</span>
                    </h3>
                    <p className="archive-intro">
                      你好，我是周珺瑜。我的学习与实践从人机交互延伸到科技传播，也从视觉设计走向
                      AI 产品。我喜欢先弄清楚问题，再通过研究、设计和 Vibe
                      Coding，把想法变成可体验的东西。
                    </p>
                    <nav className="chapter-stickers" aria-label="我的五个切面">
                      <span className="chapter-stickers-note">
                        PICK A STICKER / 从这里认识我 ↙
                      </span>
                      {chapters.map((chapter, i) => {
                        const Icon = chapter.icon;
                        return (
                          <a
                            className={`chapter-sticker sticker-${i}`}
                            href={chapter.href}
                            key={chapter.label}
                            tabIndex={preview ? -1 : undefined}
                          >
                            <span className="sticker-label">
                              <Icon size={26} />
                              <strong>{chapter.label}</strong>
                              <ArrowUpRight size={22} />
                            </span>
                            <span className="sticker-strip">
                              0{i + 1} ↗ {chapter.en}
                            </span>
                          </a>
                        );
                      })}
                    </nav>
                    <p className="archive-small-manifesto">
                      认真思考，也大胆动手。
                      <br />
                      <span>每一个切面，都藏着一点新的好奇心。</span>
                    </p>
                  </div>
                  <aside className="archive-attachments">
                    <figure className="archive-polaroid">
                      <span className="paper-tape" aria-hidden="true" />
                      <img
                        src="/assets/junyu-life.jpg"
                        alt="周珺瑜戴着蓝色帽子、手持摄像机的生活照"
                        width="696"
                        height="872"
                        loading="eager"
                      />
                      <figcaption>
                        Junyu Zhou <Sparkles size={21} />
                      </figcaption>
                    </figure>
                    <div className="archive-contact-slip">
                      <div>
                        <MapPin size={15} />
                        <span>中国科学技术大学</span>
                      </div>
                      <a href="mailto:373483751@qq.com">
                        <Mail size={15} />
                        <span>373483751@qq.com</span>
                      </a>
                      <span className="archive-stamp">
                        CURIOUS MIND
                        <br />
                        <b>JY / 026</b>
                        <br />
                        ALWAYS MAKING
                      </span>
                    </div>
                  </aside>
                </div>
                <div className="archive-bottom">
                  <div>
                    <span>EDUCATION</span>
                    <p>
                      <strong>中国科学技术大学</strong> 科技传播 · 保送{' '}
                      <small>2025—2028</small>
                      <br />
                      <strong>南京师范大学</strong> 人机交互{' '}
                      <small>2021—2025</small>
                    </p>
                  </div>
                  <a
                    href="/documents/academic-resume.pdf"
                    download="周珺瑜-设计与学术简历.pdf"
                  >
                    完整设计与学术简历
                    <Download size={16} />
                  </a>
                </div>
                <div className="archive-page-number" aria-hidden="true">
                  JUNYU ZHOU — SELECTED LIFE & WORK <span>01 / 05</span>
                </div>
              </div>
            </div>
            <div className="archive-desk-caption">
              <span>SCROLL TO EXPLORE MY WORK</span>
              <span>CONTINUED BELOW ↓</span>
            </div>
          </div>
        </section>
      }
    </Translate>
  );
});

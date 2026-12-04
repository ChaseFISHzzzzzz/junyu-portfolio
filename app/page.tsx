'use client';
import { Translate } from './SitePreferences';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Plus } from 'lucide-react';
import { type Design } from './content';
import { AboutSection } from './AboutSection';
import { CinematicHero } from './CinematicHero';
import { WorkShowcase, CampusShowcase, CaseStudyDialog } from './WorkShowcase';
import { ClosingLetter } from './ClosingLetter';
import { ProductExperience } from './ProductExperience';
import { SkillsBoard } from './SkillsBoard';
import { ResearchPapers } from './ResearchPapers';
import { BeyondWork } from './BeyondWork';
import { BrandLogo } from './BrandLogo';
import { SiteControls } from './SitePreferences';

export default function Home() {
  const [selected, setSelected] = useState<Design | null>(null);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [cinemaActive, setCinemaActive] = useState(false);
  const caseReturnFocus = useRef<HTMLElement | null>(null);
  function selectDesign(design: Design) {
    caseReturnFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelected(design);
  }
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 80);
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(
              entry.target.id === 'skills' ? 'campus' : entry.target.id,
            );
      },
      { rootMargin: '-15% 0px -65% 0px' },
    );
    document
      .querySelectorAll('section[id]')
      .forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', scroll);
      observer.disconnect();
    };
  }, []);
  return (
    <Translate>
      {
        <main>
          <a className="skip-link" href="#experience" inert={cinemaActive}>
            跳到实习档案
          </a>
          <header
            inert={cinemaActive}
            className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
          >
            <a
              className="wordmark logo-wordmark"
              href="#home"
              aria-label="周珺瑜 首页"
            >
              <BrandLogo />
            </a>
            <nav aria-label="主导航">
              <a className={active === 'home' ? 'active' : ''} href="#home">
                首页
              </a>
              <a className={active === 'about' ? 'active' : ''} href="#about">
                关于
              </a>
              {[
                ['experience', '实习'],
                ['startup', '创业'],
                ['research', '研究'],
                ['campus', '校园'],
                ['life', '生活'],
              ].map(([id, label]) => (
                <a
                  key={id}
                  className={active === id ? 'active' : ''}
                  href={`#${id}`}
                >
                  {label}
                </a>
              ))}
              <a
                className={active === 'contact' ? 'active' : ''}
                href="#contact"
              >
                联系 <ArrowUpRight size={13} />
              </a>
            </nav>
            <a
              className="resume-link"
              href="/documents/resume.pdf"
              download="周珺瑜-产品简历.pdf"
            >
              下载简历 <Download size={14} />
            </a>
            <SiteControls />
          </header>
          <CinematicHero onActiveChange={setCinemaActive} />
          <div inert={cinemaActive}>
            <AboutSection />
            <div className="discipline-strip" aria-label="研究与创作方向">
              <span>AI PRODUCT</span>
              <Plus />
              <span>HUMAN–COMPUTER INTERACTION</span>
              <Plus />
              <span>DESIGN & RESEARCH</span>
              <span className="strip-end">
                持续探索中 <i />
              </span>
            </div>
            <ProductExperience />
            <WorkShowcase />
            <ResearchPapers />
            <CampusShowcase onSelect={selectDesign} />
            <SkillsBoard />
            <BeyondWork />
            <ClosingLetter onSelect={selectDesign} />
          </div>
          <CaseStudyDialog
            selected={selected}
            onClose={() => setSelected(null)}
            returnFocus={caseReturnFocus}
          />
        </main>
      }
    </Translate>
  );
}

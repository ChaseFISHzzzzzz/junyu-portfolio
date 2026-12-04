'use client';
import { Translate } from './SitePreferences';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { internships } from './internships';

const folderNames = ['TENCENT', 'iFLYTEK', 'Xiaomi', 'DEWU'];
const folderNotes = [
  'AI 游戏 · 生成与交互',
  '智能驾驶 · 数据产品',
  'IoT · 家庭网络体验',
  '推荐策略 · 数据分析',
];

export function ProductExperience() {
  const [opening, setOpening] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function openFolder(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    if (opening) return;
    setOpening(id);
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    timer.current = setTimeout(
      () => {
        window.location.assign(`/experience/${id}`);
        setOpening(null);
      },
      reduced ? 0 : 340,
    );
  }
  return (
    <Translate>
      {
        <section className="section internship-library" id="experience">
          <div className="folder-library-heading">
            <div>
              <span className="eyebrow">01 / 实习 · THE WORK FILES</span>
              <h2>实习经历</h2>
            </div>
            <div>
              <p>四家公司，四个真实的产品现场。</p>
              <span>
                抽出文件夹，走进一段经历 <ArrowDown size={16} />
              </span>
            </div>
          </div>
          <div className="folder-cabinet">
            <div className="cabinet-top">
              <span>JUNYU ZHOU / INTERNSHIP ARCHIVE</span>
              <span>2025 — 2026</span>
            </div>
            <div className="internship-folders">
              {internships.map((job, i) => (
                <a
                  key={job.id}
                  href={`/experience/${job.id}`}
                  onClick={(e) => openFolder(e, job.id)}
                  className={`internship-folder folder-${job.id}${opening === job.id ? ' is-opening' : ''}`}
                  aria-label={`打开${job.company}实习档案`}
                >
                  <span className="folder-back" aria-hidden="true" />
                  <span className="folder-paper paper-rear" aria-hidden="true">
                    <span>PROJECT NOTES</span>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="folder-paper paper-front">
                    <small>
                      0{i + 1} / {job.date}
                    </small>
                    <strong>{job.role}</strong>
                    <span>{folderNotes[i]}</span>
                    <i className="paper-rule" />
                  </span>
                  <span className="folder-front">
                    <span className="folder-spine">
                      <span>PERSONAL FILE — 0{i + 1}</span>
                      <ArrowUpRight size={25} />
                    </span>
                    <strong className="folder-brand">{folderNames[i]}</strong>
                    <span className="folder-company">
                      {job.company}
                      <small>{job.unit}</small>
                    </span>
                    <span className="folder-bottom">
                      <span>{job.date}</span>
                      <span>打开档案 ↗</span>
                    </span>
                  </span>
                </a>
              ))}
            </div>
            <div className="cabinet-footer">
              <span>每一次实践，都留下一点新的方法。</span>
              <a href="/documents/resume.pdf" download="周珺瑜-产品简历.pdf">
                完整产品简历 <Download size={16} />
              </a>
            </div>
          </div>
        </section>
      }
    </Translate>
  );
}

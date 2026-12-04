import { Translate } from '../../SitePreferences';
/* Full-document navigation intentionally bypasses the client router for reliable folder returns. */
/* oxlint-disable next/no-html-link-for-pages */
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { internships } from '../../internships';
import { GameConsole } from '../../GameConsole';
import { CaseDiagram } from '../../CaseDiagram';
import { BrandLogo } from '../../BrandLogo';
import { SiteControls } from '../../SitePreferences';

export function generateStaticParams() {
  return internships.map(({ id }) => ({ company: id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ company: string }>;
}) {
  const { company } = await params;
  const job = internships.find((entry) => entry.id === company);
  return {
    title: job ? `${job.company} · ${job.role} — 周珺瑜` : '实习档案 — 周珺瑜',
  };
}

export default async function InternshipPage({
  params,
}: {
  params: Promise<{ company: string }>;
}) {
  const { company } = await params;
  const index = internships.findIndex((entry) => entry.id === company);
  if (index === -1) notFound();
  const job = internships[index];
  const next = internships[(index + 1) % internships.length];
  return (
    <Translate>
      {
        <main className={`internship-detail detail-${job.id}`}>
          <header className="case-file-nav">
            <a href="/#experience" data-return-to-folders>
              <ArrowLeft size={18} /> 返回实习文件夹
            </a>
            <a href="/" className="case-brand" aria-label="周珺瑜首页">
              <BrandLogo />
              <span> / WORK ARCHIVE</span>
            </a>
            <a href="/documents/resume.pdf" download="周珺瑜-产品简历.pdf">
              简历 <Download size={16} />
            </a>
            <SiteControls />
          </header>
          <div className="case-file-body">
            <section className="case-file-cover">
              <div className="case-file-index">
                <span>FIELD FILE / 0{index + 1}</span>
                <span>{job.date}</span>
              </div>
              <div className="case-file-cover-grid">
                <div>
                  <p className="case-file-company">
                    {job.company}
                    <span>{job.unit}</span>
                  </p>
                  <h1>{job.title}</h1>
                  <p className="case-role-label">{job.role}</p>
                </div>
                <aside className="case-index-card">
                  <span className="mini-label">THIS FILE CONTAINS</span>
                  <ol>
                    {job.chapters.map((chapter, i) => (
                      <li key={chapter.title}>
                        <a href={`#chapter-${i + 1}`}>
                          <span>0{i + 1}</span>
                          {chapter.title}
                          <ArrowUpRight size={16} />
                        </a>
                      </li>
                    ))}
                  </ol>
                  <div className="file-owner">
                    <span>记录者</span>
                    <strong>
                      周珺瑜<small>Junyu Zhou</small>
                    </strong>
                  </div>
                </aside>
              </div>
            </section>
            <section className="case-file-context">
              <div>
                <span className="case-small-title">01 / 项目背景</span>
                <p>{job.background}</p>
              </div>
              <div>
                <span className="case-small-title">我负责的部分</span>
                <p>{job.responsibility}</p>
              </div>
            </section>
            <div className="case-file-metrics">
              {job.metrics.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            {job.id === 'tencent' ? (
              <GameConsole />
            ) : (
              <CaseDiagram company={job.id} />
            )}
            {job.id === 'tencent' && (
              <section
                className="case-photo-shelf"
                aria-label={`${job.company}实习影像`}
              >
                <div className="case-photo-heading">
                  <span>FIELD MOMENTS / 实习现场</span>
                  <p>在腾讯，工作的日常也值得记录。</p>
                </div>
                <div className="case-photo-slots tencent-photo-gallery">
                  {[
                    [
                      'tencent-campus.webp',
                      '走进腾讯',
                      '腾讯园区的建筑与 Tencent 标识',
                    ],
                    [
                      'tencent-desk.webp',
                      '工位上的小伙伴',
                      '工位上戴着黄色围巾的企鹅玩偶',
                    ],
                    [
                      'tencent-junyu.webp',
                      '我的实习日常',
                      '周珺瑜戴着腾讯工牌与企鹅玩偶的合影',
                    ],
                  ].map(([file, caption, alt], i) => (
                    <figure className="reserved-photo field-photo" key={file}>
                      <Image
                        unoptimized
                        src={`/assets/${file}`}
                        alt={alt}
                        width={960}
                        height={1280}
                        loading="lazy"
                      />
                      <figcaption>
                        <span>TENCENT / 0{i + 1}</span>
                        <span>{caption}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            <section className="case-file-chapters" aria-label="项目过程与产出">
              {job.chapters.map((chapter, i) => (
                <article
                  id={`chapter-${i + 1}`}
                  key={chapter.title}
                  className="case-file-chapter"
                >
                  <div className="case-chapter-number">
                    0{i + 1}
                    <span>PROJECT NOTE</span>
                  </div>
                  <div>
                    <h2>{chapter.title}</h2>
                    <p>{chapter.body}</p>
                    <div className="chapter-deliverable">
                      <span>OUTPUT</span>
                      <strong>{chapter.output}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </section>
            <section className="case-process">
              <span className="case-small-title">把方法留下来</span>
              <h2>{job.flowTitle}</h2>
              <ol>
                {job.flow.map((step, i) => (
                  <li key={step}>
                    <span>0{i + 1}</span>
                    <strong>{step}</strong>
                    {i < job.flow.length - 1 && <ArrowRight size={18} />}
                  </li>
                ))}
              </ol>
              <p>{job.conclusion}</p>
            </section>
            <footer className="case-file-next">
              <a href="/#experience" data-return-to-folders>
                <ArrowLeft size={18} />
                放回文件夹
              </a>
              <a href={`/experience/${next.id}`}>
                <span>NEXT FILE / 下一段经历</span>
                <strong>
                  {next.company} <ArrowUpRight size={32} />
                </strong>
              </a>
            </footer>
          </div>
        </main>
      }
    </Translate>
  );
}

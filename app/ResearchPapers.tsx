'use client';
import { Translate } from './SitePreferences';

import { useState } from 'react';
import { ArrowUpRight, CornerDownLeft } from 'lucide-react';

const papers = [
  {
    id: 'cultural',
    topic: '文化如何进入虚拟空间？',
    category: 'CULTURE × VIRTUAL REALITY',
    venue: 'HCII / VAMR 2024',
    role: '第一作者',
    title:
      'Exploration of Cultural IP Image and Common Pattern Gene Extraction in Virtual Reality Design Interaction',
    description:
      '以福建惠安女服饰为案例，分析纹样、色彩与地域文化特征，提取并重构用于虚拟 IP 的设计元素；进一步构建 VR 文化 IP 生成系统，探索文化转译与沉浸交互。',
    methods: ['文化基因提取', '纹样比较', 'VR 原型', '20 人评价'],
    detail:
      '从纹样、色彩与文化语义中提取设计元素，构建虚拟形象。研究邀请 20 人从形象生动性、文化特征、沉浸感、记忆性与易理解性等方面评价系统。我是该论文第一作者及通讯作者。',
    image: '/assets/research-cultural.webp',
    caption: '收录论文集封面 · VAMR / HCII 2024',
    source: 'https://link.springer.com/chapter/10.1007/978-3-031-61041-7_20',
  },
  {
    id: 'chatbots',
    topic: '聊天机器人能怎样辅助健康管理？',
    category: 'CONVERSATIONAL AI × HEALTH',
    venue: 'JOURNAL OF MEDICAL INTERNET RESEARCH / 2024',
    role: '共同作者',
    title:
      'Application of Chatbots to Help Patients Self-Manage Diabetes: Systematic Review and Meta-Analysis',
    description:
      '系统梳理 25 项聊天机器人辅助糖尿病自我管理的研究，比较服务内容、交互方式与评价指标，并对糖化血红蛋白和体重进行 Meta 分析。',
    methods: ['系统综述', 'Meta 分析', '研究质量评估'],
    detail:
      '研究提示聊天机器人辅助血糖管理的潜力，同时指出高质量随机对照证据仍不足。作为共同作者，我参与了研究调查与论文审阅修订；研究贡献以正式发表记录为据。',
    image: '/assets/research-chatbots.webp',
    caption: 'Figure 1 · PRISMA 文献筛选流程',
    source: 'https://www.jmir.org/2024/1/e60380/',
  },
];
function Paper({
  paper,
  index,
}: {
  paper: (typeof papers)[number];
  index: number;
}) {
  const [unfolded, setUnfolded] = useState(false);
  return (
    <Translate>
      {
        <article className={`research-paper${unfolded ? ' is-unfolded' : ''}`}>
          <div className="paper-binding" aria-hidden="true" />
          <div className="paper-topline">
            <span>RESEARCH NOTE / 0{index + 1}</span>
            <span>{paper.role}</span>
          </div>
          <span className="research-paper-category">{paper.category}</span>
          <h3>{paper.topic}</h3>
          <p className="research-paper-abstract">{paper.description}</p>
          <figure className={`paper-figure paper-figure-${paper.id}`}>
            <a
              href={paper.source}
              target="_blank"
              rel="noreferrer"
              aria-label={`阅读原论文：${paper.title}`}
            >
              <img src={paper.image} alt={paper.caption} loading="lazy" />
            </a>
            <figcaption>
              {paper.caption}
              <ArrowUpRight size={14} />
            </figcaption>
          </figure>
          {paper.id === 'chatbots' && (
            <p className="paper-image-credit">
              © Wu et al., <i>Journal of Medical Internet Research</i>, 2024,
              26:e60380.{' '}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noreferrer"
              >
                CC BY 4.0
              </a>{' '}
              ·{' '}
              <a
                href="/assets/research-credits.txt"
                target="_blank"
                rel="noreferrer"
              >
                图像来源
              </a>
            </p>
          )}
          <div className="paper-citation">
            <span>{paper.venue}</span>
            <h4>{paper.title}</h4>
          </div>
          <div className="paper-method-tags">
            {paper.methods.map((method) => (
              <span key={method}>{method}</span>
            ))}
          </div>
          <div
            className="paper-extra"
            id={`paper-extra-${paper.id}`}
            hidden={!unfolded}
          >
            <strong>研究笔记 / WHAT I LOOKED INTO</strong>
            <p>{paper.detail}</p>
            {paper.id === 'chatbots' && (
              <a
                className="paper-page-link"
                href="/assets/research-jmir-page.webp"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/assets/research-jmir-page.webp"
                  alt="JMIR 正式论文首页，列出包括 Junyu Zhou 在内的作者"
                  loading="lazy"
                />
                查看论文首页 ↗
              </a>
            )}
            <a href={paper.source} target="_blank" rel="noreferrer">
              阅读正式论文 <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="paper-bottomline">
            <span>{unfolded ? '笔记已展开' : '掀开一角，读研究笔记'}</span>
            <span>JY / 0{index + 1}</span>
          </div>
          <button
            className="paper-fold"
            aria-label={`${unfolded ? '收起' : '展开'}${paper.topic}研究笔记`}
            aria-expanded={unfolded}
            aria-controls={`paper-extra-${paper.id}`}
            onClick={() => setUnfolded(!unfolded)}
          >
            <CornerDownLeft size={19} />
          </button>
        </article>
      }
    </Translate>
  );
}
export function ResearchPapers() {
  return (
    <Translate>
      {
        <section className="section research-section" id="research">
          <div className="section-heading heading-split">
            <div>
              <span className="eyebrow">
                03 / 研究 · QUESTIONS WORTH ASKING
              </span>
              <h2>学术论文</h2>
            </div>
          </div>
          <div className="research-paper-desk">
            {papers.map((paper, i) => (
              <Paper paper={paper} index={i} key={paper.id} />
            ))}
          </div>
          <div className="research-more">
            <span>ALSO IN MY RESEARCH NOTEBOOK</span>
            <p>
              中国居民心理与行为调查研究 · 16—19 世纪中国陶瓷工艺文化的海外传播
              · 咖啡渣可持续材料探索
            </p>
            <a
              href="/documents/academic-resume.pdf"
              download="周珺瑜-设计与学术简历.pdf"
            >
              完整学术简历 <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      }
    </Translate>
  );
}

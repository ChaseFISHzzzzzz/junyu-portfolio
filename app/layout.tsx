import type { Metadata } from 'next';
import { SitePreferences } from './SitePreferences';
import { PortfolioChat } from './PortfolioChat';
import './globals.css';
import './cinematic.css';
import './archive.css';
import './showcase.css';
import './experience.css';
import './folders.css';
import './personal.css';
import './chapters.css';
import './motion-refinement.css';
export const metadata: Metadata = {
  title: '周珺瑜 Junyu Zhou · AI 产品与设计',
  description:
    '从人机交互出发，连接 AI、产品与设计。周珺瑜的个人简历、Vibe Coding 项目与设计作品集。',
  icons: {
    icon: { url: '/junyu-favicon.png', type: 'image/png', sizes: '64x64' },
    shortcut: '/junyu-favicon.png',
  },
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <SitePreferences>{children}<PortfolioChat /></SitePreferences>
        <footer className="site-filing" translate="no">
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
            皖ICP备2026033968号-1
          </a>
        </footer>
      </body>
    </html>
  );
}

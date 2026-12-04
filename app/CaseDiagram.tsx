import { Translate } from './SitePreferences';
import {
  ArrowRight,
  Check,
  Database,
  Network,
  Search,
  Route,
  Layers,
} from 'lucide-react';

export function CaseDiagram({ company }: { company: string }) {
  if (company === 'iflytek')
    return (
      <Translate>
        {
          <figure className="case-system-map map-data">
            <figcaption>
              <span>DELIVERY SYSTEM</span>
              <strong>让每一份数据，都有清晰的去向。</strong>
            </figcaption>
            <div className="data-map-lanes">
              <div className="map-input">
                <span>需求入口</span>
                <strong>项目需求</strong>
                <small>任务与采集要求</small>
              </div>
              <ArrowRight className="map-connector" />
              <div className="map-process-nodes">
                <div>
                  <Route size={23} />
                  <strong>路采</strong>
                  <span>任务与车辆</span>
                </div>
                <div>
                  <Database size={23} />
                  <strong>上云</strong>
                  <span>数据状态</span>
                </div>
                <div>
                  <Check size={23} />
                  <strong>质检</strong>
                  <span>处理与验收</span>
                </div>
              </div>
              <ArrowRight className="map-connector" />
              <div className="map-input map-delivery">
                <span>交付出口</span>
                <strong>算法迭代</strong>
                <small>可追踪的数据交付</small>
              </div>
            </div>
            <div className="map-caption-line">
              <span>研采数据看板</span>
              <span>贯穿采集状态与交付进展</span>
            </div>
          </figure>
        }
      </Translate>
    );
  if (company === 'xiaomi')
    return (
      <Translate>
        {
          <figure className="case-system-map map-network">
            <figcaption>
              <span>HOME NETWORK EXPERIENCE</span>
              <strong>找到入口。看懂状态。处理异常。</strong>
            </figcaption>
            <div className="network-map">
              <div className="network-center">
                <Network size={32} />
                <strong>家庭网络</strong>
                <span>聚合入口与设备</span>
              </div>
              <div className="network-branches">
                <div>
                  <span>01</span>
                  <strong>设备拓扑图</strong>
                  <p>设备之间如何连接</p>
                </div>
                <div>
                  <span>02</span>
                  <strong>全屋热力图</strong>
                  <p>空间里的网络覆盖</p>
                </div>
                <div>
                  <span>03</span>
                  <strong>网络加速</strong>
                  <p>网络监测与异常处理</p>
                </div>
              </div>
            </div>
            <div className="map-caption-line">
              <span>用户体验</span>
              <span>从分散的信息，回到完整的家庭场景</span>
            </div>
          </figure>
        }
      </Translate>
    );
  if (company === 'dewu')
    return (
      <Translate>
        {
          <figure className="case-system-map map-recommendation">
            <figcaption>
              <span>RECOMMENDATION THINKING</span>
              <strong>把确定的需求和探索的需求，分别理解。</strong>
            </figcaption>
            <div className="recommendation-lanes">
              <div>
                <Search size={28} />
                <span>传统推荐</span>
                <strong>确定性需求</strong>
                <p>明确目标与已知兴趣</p>
              </div>
              <span className="recommendation-plus">＋</span>
              <div>
                <Layers size={28} />
                <span>大模型推荐</span>
                <strong>探索性需求</strong>
                <p>补充理解与发现空间</p>
              </div>
            </div>
            <div className="map-caption-line">
              <span>分层评测</span>
              <span>用户层级 × 场景价值</span>
            </div>
          </figure>
        }
      </Translate>
    );
  return null;
}

import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 数据统计：展示网站所有数据

export default {
  name: 'stats',
  title: '数据统计',
  css: `
      [hidden] { display: none !important; }
      .stats-wrap .gp-panel-body { padding: 10px 12px; }
      .stat-loading { text-align: center; padding: 30px 0; font-size: 11px; color: var(--pl-text-3); }
      .stat-error { text-align: center; padding: 24px 10px; }
      .stat-error-ico {
        width: 30px; height: 30px; margin: 0 auto 8px; border: 1px solid var(--pl-red);
        border-radius: 2px; display: flex; align-items: center; justify-content: center;
        font-family: var(--pl-font-pixel); font-size: 18px; color: var(--pl-red);
      }
      .stat-error-msg { font-size: 11px; color: var(--pl-red); margin-bottom: 9px; }
      .stat-retry {
        height: 30px; padding: 0 12px; border: 1px solid #8f5c0d; border-bottom: 2px solid #8f5c0d;
        border-radius: 2px; background: var(--pl-gold); color: var(--pl-gold-ink);
        font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
      }

      .overview-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
      .overview-item {
        text-align: center; padding: 9px 4px; background: var(--pl-bg);
        border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .overview-num { font-family: var(--pl-font-pixel); font-size: 20px; color: var(--pl-text); line-height: 1.2; }
      .overview-label { font-size: 10px; color: var(--pl-text-3); margin-top: 2px; }

      .fact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
      .fact-item { padding: 8px 9px; background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px; }
      .fact-num { font-family: var(--pl-font-pixel); font-size: 15px; color: var(--pl-text); line-height: 1.3; }
      .fact-num small { font-family: inherit; font-size: 9px; color: var(--pl-text-3); }
      .fact-label { font-size: 10px; color: var(--pl-text-3); margin-top: 2px; line-height: 1.45; }

      .trend-bars { display: flex; align-items: flex-end; gap: 3px; height: 86px; padding-top: 4px; }
      .trend-col { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 3px; height: 100%; }
      .trend-bar { width: 100%; max-width: 14px; background: var(--pl-line-2); min-height: 2px; border-radius: 1px 1px 0 0; }
      .trend-bar.is-today { background: var(--pl-gold); }
      .trend-x { font-family: var(--pl-font-pixel); font-size: 7px; color: var(--pl-text-3); white-space: nowrap; transform: scale(.9); }
      .trend-note { margin-top: 7px; font-size: 10px; line-height: 1.6; color: var(--pl-text-3); }

      .chart-bars { display: flex; flex-direction: column; gap: 7px; }
      .chart-row { display: flex; align-items: center; gap: 7px; }
      .chart-label {
        width: 74px; flex: none; font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-2);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .chart-bar-wrap { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; height: 18px; }
      .chart-bar { height: 8px; background: var(--pl-gold); border-radius: 1px; min-width: 2px; }
      .chart-value { font-size: 9px; color: var(--pl-text-3); white-space: nowrap; }

      .tag-cloud { display: flex; flex-wrap: wrap; gap: 5px; }
      .tag-chip {
        display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 7px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
        font-size: 10px; color: var(--pl-text-2);
      }
      .tag-chip.hot { border-color: var(--pl-gold); background: var(--pl-gold-soft); color: var(--pl-text); }
      .tag-chip .tag-n { font-family: var(--pl-font-pixel); font-size: 8px; color: var(--pl-gold); }
    `,
  template: `
    <div class="gp-wrap stats-wrap">
      <header class="gp-top">
        <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">站务数据</h1>
          <span class="gp-en">STATION STATS</span>
        </div>
      </header>

      <section v-if="loading" class="gp-panel">
        <div class="gp-panel-body stat-loading">加载中...</div>
      </section>
      <section v-else-if="error" class="gp-panel">
        <div class="gp-panel-body stat-error">
          <div class="stat-error-ico">!</div>
          <div class="stat-error-msg">{{ error }}</div>
          <button class="stat-retry" @click="loadData">重试</button>
        </div>
      </section>
      <template v-else>
        <section class="gp-panel">
          <div class="gp-panel-head">
            <span class="gp-panel-title">总览</span>
            <span class="gp-panel-en">OVERVIEW</span>
          </div>
          <div class="gp-panel-body">
            <div class="overview-grid">
              <div class="overview-item">
                <div class="overview-num">{{ stats.totalUsers }}</div>
                <div class="overview-label">居民</div>
              </div>
              <div class="overview-item">
                <div class="overview-num">{{ stats.totalWorks }}</div>
                <div class="overview-label">作品</div>
              </div>
              <div class="overview-item">
                <div class="overview-num">{{ stats.totalLikes }}</div>
                <div class="overview-label">点赞</div>
              </div>
              <div class="overview-item">
                <div class="overview-num">{{ stats.totalComments }}</div>
                <div class="overview-label">评论</div>
              </div>
            </div>
          </div>
        </section>

        <section class="gp-panel">
          <div class="gp-panel-head">
            <span class="gp-panel-title">站内冷知识</span>
            <span class="gp-panel-en">FUN FACTS</span>
          </div>
          <div class="gp-panel-body">
            <div class="fact-grid">
              <div class="fact-item">
                <div class="fact-num">{{ stats.totalPixels.toLocaleString() }} <small>格</small></div>
                <div class="fact-label">大家一共涂了多少像素</div>
              </div>
              <div class="fact-item">
                <div class="fact-num">{{ stats.townDays }} <small>天</small></div>
                <div class="fact-label">从第一幅作品到现在</div>
              </div>
              <div class="fact-item">
                <div class="fact-num">{{ stats.creatorCount }} <small>位</small></div>
                <div class="fact-label">真正动过笔的创作者</div>
              </div>
              <div class="fact-item">
                <div class="fact-num">{{ stats.avgLikes }} <small>个</small></div>
                <div class="fact-label">平均每幅作品收获的赞</div>
              </div>
              <div class="fact-item">
                <div class="fact-num">{{ stats.animWorks }} <small>幅</small></div>
                <div class="fact-label">会动的帧动画</div>
              </div>
              <div class="fact-item">
                <div class="fact-num">{{ stats.cameraWorks }} <small>幅</small></div>
                <div class="fact-label">照片转像素画</div>
              </div>
              <div class="fact-item">
                <div class="fact-num">{{ stats.zeroLikeWorks }} <small>幅</small></div>
                <div class="fact-label">还在等第一个赞</div>
              </div>
              <div class="fact-item">
                <div class="fact-num">{{ stats.busiestTime }}</div>
                <div class="fact-label">最高产的创作时段</div>
              </div>
            </div>
          </div>
        </section>

        <section class="gp-panel">
          <div class="gp-panel-head">
            <span class="gp-panel-title">近 14 天创作热度</span>
            <span class="gp-panel-en">14-DAY TREND</span>
          </div>
          <div class="gp-panel-body">
            <div class="trend-bars">
              <div v-for="(d, i) in stats.trend" :key="i" class="trend-col" :title="d.label + '：' + d.count + ' 幅'">
                <div
                  class="trend-bar"
                  :class="{ 'is-today': i === stats.trend.length - 1 }"
                  :style="{ height: Math.max(2, Math.round((d.count / stats.trendMax) * 72)) + 'px' }"
                ></div>
                <div class="trend-x">{{ d.label }}</div>
              </div>
            </div>
            <div class="trend-note">最近 7 天 {{ stats.recent7 }} 幅，上一个 7 天 {{ stats.prev7 }} 幅 —— 今天那根是金色</div>
          </div>
        </section>

        <section class="gp-panel">
          <div class="gp-panel-head">
            <span class="gp-panel-title">大家都怎么画</span>
            <span class="gp-panel-en">METHODS</span>
          </div>
          <div class="gp-panel-body">
            <div class="chart-bars">
              <div v-for="item in stats.methodDistribution" :key="item.key" class="chart-row">
                <div class="chart-label">{{ item.label }}</div>
                <div class="chart-bar-wrap">
                  <div class="chart-bar" :style="{ width: item.percent + '%' }"></div>
                  <div class="chart-value">{{ item.count }} ({{ item.percent }}%)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="gp-panel">
          <div class="gp-panel-head">
            <span class="gp-panel-title">画布尺寸分布</span>
            <span class="gp-panel-en">CANVAS SIZES</span>
          </div>
          <div class="gp-panel-body">
            <div class="chart-bars">
              <div v-for="item in stats.sizeDistribution" :key="item.size" class="chart-row">
                <div class="chart-label">{{ item.size }}</div>
                <div class="chart-bar-wrap">
                  <div class="chart-bar" :style="{ width: item.percent + '%' }"></div>
                  <div class="chart-value">{{ item.count }} ({{ item.percent }}%)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section v-if="stats.topTags.length" class="gp-panel">
          <div class="gp-panel-head">
            <span class="gp-panel-title">热门标签</span>
            <span class="gp-panel-en">TOP TAGS</span>
          </div>
          <div class="gp-panel-body">
            <div class="tag-cloud">
              <span
                v-for="(t, i) in stats.topTags"
                :key="t.name"
                class="tag-chip"
                :class="{ hot: i < 6 }"
              >#{{ t.name }} <span class="tag-n">{{ t.count }}</span></span>
            </div>
          </div>
        </section>
      </template>
    </div>
  `,
  async mounted() {
    await this.loadData()
  },
  methods: {
    async loadData() {
      this.loading = true
      this.error = null
      try {
        const res = await fetch('/api/stats')
        if (!res.ok) {
          const text = await res.text().catch(() => '')
          throw new Error(text || ('请求失败 (' + res.status + ')'))
        }
        const data = await res.json()
        if (data.ok) {
          this.stats = data.stats
        } else {
          throw new Error(data.error || '加载失败')
        }
      } catch (e) {
        console.error('Failed to load stats:', e)
        this.error = e.message || '网络错误，请稍后重试'
      } finally {
        this.loading = false
      }
    }
  },
  data() {
    return {
      loading: true,
      error: null,
      stats: {
        totalUsers: 0,
        totalWorks: 0,
        totalLikes: 0,
        totalComments: 0,
        totalPixels: 0,
        creatorCount: 0,
        animWorks: 0,
        cameraWorks: 0,
        zeroLikeWorks: 0,
        townDays: 0,
        avgLikes: 0,
        busiestTime: '—',
        trend: [],
        trendMax: 1,
        recent7: 0,
        prev7: 0,
        methodDistribution: [],
        sizeDistribution: [],
        topTags: [],
        contest: { week: '', theme: '', prompt: '', joined: 0, votes: 0, top: [] },
      },
    }
  },
}

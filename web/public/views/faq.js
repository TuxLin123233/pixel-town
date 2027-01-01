import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 常见问题 / 争议说明页：解释一些看起来"应该支持"但暂时没做的功能
export default {
  name: 'faq',
  title: '常见问题',
  css: `
      [hidden] { display: none !important; }
      .faq-sec { margin-bottom: 10px; }
      .q-title {
        display: flex; align-items: flex-start; gap: 7px;
        margin: 0 0 6px; font-size: 12px; font-weight: 600; color: var(--pl-text); line-height: 1.5;
      }
      .q-title::before { content: '?'; flex: none; font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-gold); line-height: 1.7; }
      .q-body { font-size: 11px; line-height: 1.85; color: var(--pl-text-2); }
      .q-body p { margin: 0 0 8px; }
      .q-body p:last-child { margin-bottom: 0; }
      .q-body b { color: var(--pl-text); font-weight: 600; }
      .q-body + .q-title { margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--pl-line); }

      .num-table { width: 100%; border-collapse: collapse; margin: 9px 0; font-size: 11px; }
      .num-table th, .num-table td { padding: 6px 5px; text-align: left; border-bottom: 1px solid var(--pl-line); }
      .num-table th { font-size: 10px; color: var(--pl-text-3); font-weight: 600; }
      .num-table td { color: var(--pl-text-2); }
      .num-table td:last-child, .num-table th:last-child { text-align: right; }
      .num-table .bad { color: var(--pl-red); font-weight: 600; }
      .num-table .ok { color: var(--pl-green); font-weight: 600; }

      .verdict {
        margin-top: 10px; padding: 8px 10px; border-radius: 2px;
        background: var(--pl-gold-soft); border: 1px solid var(--pl-line); border-left: 3px solid var(--pl-gold);
        font-size: 11px; line-height: 1.75; color: var(--pl-text-2);
      }
      .faq-note { text-align: center; font-size: 10px; color: var(--pl-text-3); margin: 12px 0 4px; line-height: 1.7; }
    `,
  template: `
    <div class="gp-wrap faq-wrap">
      <header class="gp-top">
        <router-link class="gp-back" to="/settings">‹ 设置</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">常见问题</h1>
          <span class="gp-en">FAQ</span>
        </div>
      </header>

      <section class="gp-panel">
        <div class="gp-panel-head">
          <span class="gp-panel-title">关于画板与功能</span>
          <span class="gp-panel-en">ABOUT THE STUDIO</span>
        </div>
        <div class="gp-panel-body">
          <div class="q-title"><span>联机画板去哪了？</span></div>
          <div class="q-body">
            <p>它曾经有，但已经被我下掉了，这里说明原因，免得有人找不到。</p>
            <p><b>技术上是做不到「真的同步」。</b>联机需要所有人看到同一张画布的同一瞬间，要求服务器读写强一致。Cloudflare 的 KV 是最终一致的——两个人同时落笔时，各自会读到旧快照再写回，互相覆盖。结果就是：房主看不到别人加入、笔迹不同步，明明两人在线却提示「至少需要 2 人才能开始」。这不是延迟，是会丢数据。</p>
            <p><b>要修好得换成 Durable Object。</b>那需要用命令行单独部署一次，而且我实测发现：一旦声明了这个绑定，<b>整个网站的自动部署就会失败</b>，线上会卡在旧版本。为了不让你每次更新都要冒这个风险，我选择下掉联机，而不是留一个时好时坏的功能。</p>
            <p>如果你确实需要多人一起画，用带涂鸦功能的视频会议共享屏幕会稳定得多。感谢理解。</p>
          </div>

          <div class="q-title"><span>为什么不能做 128×128 画布？</span></div>
          <div class="q-body">
            <p>经常有人问这个，统一说明一下。技术上做得到，但代价很不划算，主要卡在两处：</p>
            <table class="num-table">
              <tr><th>尺寸</th><th>单件作品大小</th><th>结果</th></tr>
              <tr><td>16×16</td><td>3.3 KB</td><td class="ok">正常</td></tr>
              <tr><td>32×32</td><td>12.8 KB</td><td class="ok">正常</td></tr>
              <tr><td>64×64</td><td>51 KB</td><td class="ok">正常</td></tr>
              <tr><td>128×128</td><td>203.5 KB</td><td class="bad">超出上限</td></tr>
            </table>
            <p><b>第一，存不进去。</b>每件作品现在按「每格一个 [r,g,b] 数组」的格式存。128×128 是 16384 格，序列化后约 203.5 KB，而单件上限是 90 KB——上传会被直接拒绝。</p>
            <p><b>第二，存不下。</b>社区最多 5000 件。128×128 全部存满需要约 <b>994 MB</b>，正好撞上存储 1 GB 的上限。64×64 存满是 249 MB，16×16 只有 16 MB。</p>
            <p>要支持 128×128，得改成紧凑编码：调色板索引约 16.8 KB，RLE 游程编码（像素画大片同色，很吃这个优势）还能压到 2～3 KB。但即便如此，128×128 还是得单独设数量上限（比如只允许 300 件），而且手机上一次拉取这种大图会明显变慢。</p>
            <div class="verdict">
              结论：不是做不到，是<b>目前投入产出不划算</b>。像素画的主流尺寸就是 16×16 和 32×32，64×64 已经覆盖了「大幅」的需求。如果你确实需要 128×128，可以在设置里告诉我，我优先把紧凑编码做出来。
            </div>
          </div>

          <div class="q-title"><span>大画布怎么拖着看其它区域？</span></div>
          <div class="q-body">
            <p>画板工具栏里有一个 <b>手型</b>（快捷键 <b>H</b>），选中后按住拖动可以平移画布，<b>任何尺寸都能用，不会落笔</b>。它和画笔是分开的工具，互不干扰。</p>
            <p>另外 32×32 和 64×64 直接用画笔拖动也会自动变成平移（按错了不会画出奇怪的线），16×16 默认用不到平移，需要时切手型即可。</p>
          </div>

          <div class="q-title"><span>进阶功能为什么要解锁？</span></div>
          <div class="q-body">
            <p>题目模式、帧动画、每日挑战、本周主题、像素相机、镜像绘制、多草稿槽、作品标签这些<b>进阶功能默认是锁着的</b>，要先用星币或像素币在工坊工具柜里认领。</p>
            <p>星币来自委托报酬，像素币来自作画和好评；解锁之后功能会自动打开，以后也可以在设置里单独开关（只影响你这台设备，不影响别人看到作品）。</p>
          </div>

          <div class="q-title"><span>怎么删掉自己上传错的图？</span></div>
          <div class="q-body">
            <p>发布作品必须登录，作品会自动归属到你的账号。在「工坊」里可以看到自己发布的全部作品，也能删除。</p>
            <p><b>换手机只要登录同一个账号</b>，像素币、成就、头像、作品全都会跟着走，不需要再保存任何码。</p>
          </div>
        </div>
      </section>

      <div class="faq-note">还有疑问可以微信找我：Tux123233</div>
    </div>
  `,
  mounted() {},
}

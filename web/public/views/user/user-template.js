/**
 * 画师主页的 HTML 模板 —— 设计语言 V2（与「我的」页同构）
 *
 * 结构（自上而下）：
 *   顶栏（画师名 + 分享 / 刷新）→ 个人条（头像 + 名字 + 简介 + 资料）
 *   → 三栏数字 → 操作按钮 → 分段（作品 / 收藏）→ 作品格
 *
 * 说明：views/user.js 会按 id 取元素，模板里所有 id 必须保留：
 *   uBody / uHint / uRefresh / uMsg / uAv / uAvCanvas /
 *   uWorks / uMoreBtn / uChatBtn / uVisitBtn / uFollowBtn
 */

export const userTemplate = `<div class="u-wrap">

  <header class="pl-bar">
    <h1 class="pl-bar-title" id="uName">画师主页</h1>
    <span class="pl-bar-spacer"></span>
    <button class="pl-icon-btn" id="uShareBtn" type="button" title="分享主页" aria-label="分享主页">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M11 2h2v8h-2zM9 4h2v2H9zm4 0h2v2h-2zM7 6h2v2H7zm8 0h2v2h-2z"/><path d="M6 10h3v2H8v8h8v-8h-1v-2h3v12H6z"/></svg>
    </button>
    <button class="pl-icon-btn" id="uRefresh" type="button" data-label="刷新" title="刷新" aria-label="刷新">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M8 3h8v2H8zM6 5h2v2H6zM4 7h2v2H4zM2 9h2v6H2zM4 15h2v2H4zM6 17h2v2H6zM8 19h8v2H8zM16 17h2v2h-2zM18 15h2v2h-2zM20 9h2v6h-2z"/><path d="M14 1h7v2h-7zm5 2h2v2h-2zm0 4h2v2h-2zM14 9h5v2h-5zM12 7h2v4h-2z"/></svg>
    </button>
  </header>

  <!-- 屏幕阅读器用的一句话说明；不占版面 -->
  <p class="u-hint u-sr-only" id="uHint">画师主页</p>

  <div id="uBody">

    <section class="pl-me">
      <div class="me-av" id="uAv"><canvas id="uAvCanvas"></canvas></div>
      <div class="pl-me-main">
        <div class="u-bio-name">
          <span id="uBioName">…</span>
          <span class="mod-badge" id="uModBadge" hidden>审核员</span>
        </div>
        <div class="u-bio pl-me-bio" id="uBio">正在读取…</div>
        <div class="u-meta pl-me-sub" id="uMeta"></div>
      </div>
    </section>

    <section class="pl-nums">
      <div class="pl-num">
        <span class="pl-num-v" id="uStatWorks">—</span>
        <span class="pl-num-l">作品</span>
      </div>
      <div class="pl-num">
        <span class="pl-num-v" id="uStatDust">—</span>
        <span class="pl-num-l">收到的光尘</span>
      </div>
      <div class="pl-num">
        <span class="pl-num-v" id="uStatDays">—</span>
        <span class="pl-num-l">创作天数</span>
      </div>
    </section>

    <div class="pl-actions" id="uActions" hidden>
      <button class="pl-btn pl-btn-primary u-act" id="uGiveBtn" type="button" hidden>送光尘</button>
      <button class="pl-btn pl-btn-ghost u-act" id="uChatBtn" type="button" hidden>与他聊天</button>
      <button class="pl-btn pl-btn-ghost u-act" id="uVisitBtn" type="button" hidden>逛他家</button>
      <button class="pl-btn pl-btn-ghost u-act u-follow" id="uFollowBtn" type="button" hidden>＋ 加好友</button>
    </div>

    <section class="pl-works">
      <nav class="pl-segs" aria-label="画师内容">
        <button class="pl-seg on" id="uTabWorks" type="button">作品</button>
        <button class="pl-seg" id="uTabFav" type="button">收藏</button>
      </nav>

      <div class="pl-grid u-grid" id="uWorks"></div>
      <div class="pl-empty u-empty" id="uEmpty"><span class="lw-load"></span>正在读取…</div>
      <div class="pl-empty u-empty" id="uFavEmpty" hidden></div>
      <button class="pl-btn pl-btn-ghost u-more" id="uMoreBtn" type="button" hidden>查看更多</button>
    </section>

  </div>

  <!-- 送光尘 / 关注 / 网络错误等一次性提示（浮在导航上方，不占版面） -->
  <div class="u-msg" id="uMsg" hidden></div>

</div>`

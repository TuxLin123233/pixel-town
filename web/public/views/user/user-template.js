/**
 * 画师主页（画师档案）—— 游戏化重写版（2027-01）
 *
 * 结构：站内抬头（返回 / 标题 / 分享 / 刷新）
 *   → 驻站画师证（深墨头 + 头像 + 名字 + 简介 + 资料标签 + 三格账本）
 *   → 键帽操作行（送像素币 / 聊天 / 加好友）
 *   → 作品墙（标签切换 + 木框画作 + 铭牌）
 *
 * views/user.js 依赖的 id 全部保留：
 *   uBody / uHint / uRefresh / uShareBtn / uBioName / uModBadge / uBio / uMeta /
 *   uStatWorks / uStatDust / uStatDays / uActions / uGiveBtn / uChatBtn / uFollowBtn /
 *   uTabWorks / uTabFav / uWorks / uEmpty / uFavEmpty / uMoreBtn / uMsg /
 *   uAv / uAvCanvas
 * uName 已移除（JS 里有判空）；新增 uCrewNo 显示档案编号。
 */

export const userTemplate = `<div class="u-wrap">

  <header class="u-top">
    <router-link class="u-back" to="/gallery" aria-label="返回展厅">‹ 展厅</router-link>
    <div class="u-top-t">
      <h1 class="u-top-title">画师档案</h1>
      <span class="u-top-en">CREW FILE</span>
    </div>
    <button class="u-ico-btn" id="uShareBtn" type="button" title="分享主页" aria-label="分享主页">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M11 2h2v8h-2zM9 4h2v2H9zm4 0h2v2h-2zM7 6h2v2H7zm8 0h2v2h-2z"/><path d="M6 10h3v2H8v8h8v-8h-1v-2h3v12H6z"/></svg>
    </button>
    <button class="u-ico-btn" id="uRefresh" type="button" data-label="刷新" title="刷新" aria-label="刷新">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M8 3h8v2H8zM6 5h2v2H6zM4 7h2v2H4zM2 9h2v6H2zM4 15h2v2H4zM6 17h2v2H6zM8 19h8v2H8zM16 17h2v2h-2zM18 15h2v2h-2zM20 9h2v6h-2z"/><path d="M14 1h7v2h-7zm5 2h2v2h-2zm0 4h2v2h-2zM14 9h5v2h-5zM12 7h2v4h-2z"/></svg>
    </button>
  </header>

  <!-- 屏幕阅读器用的一句话说明；不占版面 -->
  <p class="u-sr-only" id="uHint">画师主页</p>

  <div id="uBody">

    <!-- 驻站画师证 -->
    <section class="u-card">
      <div class="u-card-head">
        <span class="u-card-tag">驻站画师</span>
        <span class="u-card-en">RESIDENT ARTIST</span>
        <span class="u-card-no" id="uCrewNo">NO. —</span>
      </div>

      <div class="u-card-body">
        <div class="u-av" id="uAv"><canvas id="uAvCanvas"></canvas></div>
        <div class="u-who">
          <div class="u-name-row">
            <span class="u-name" id="uBioName">…</span>
            <span class="u-mod" id="uModBadge" hidden>审核员</span>
          </div>
          <div class="u-bio" id="uBio">正在读取…</div>
        </div>
      </div>

      <div class="u-meta" id="uMeta"></div>

      <div class="u-ledger">
        <div class="u-lg-cell">
          <span class="u-lg-num" id="uStatWorks">—</span>
          <span class="u-lg-lab">作品</span>
        </div>
        <div class="u-lg-cell">
          <span class="u-lg-num" id="uStatDust">—</span>
          <span class="u-lg-lab">收到的像素币</span>
        </div>
        <div class="u-lg-cell">
          <span class="u-lg-num" id="uStatDays">—</span>
          <span class="u-lg-lab">创作天数</span>
        </div>
      </div>
    </section>

    <!-- 操作：键帽 -->
    <div class="u-actions" id="uActions" hidden>
      <button class="u-key u-key-gold" id="uGiveBtn" type="button" hidden>送像素币</button>
      <button class="u-key" id="uChatBtn" type="button" hidden>与他聊天</button>
      <button class="u-key" id="uFollowBtn" type="button" hidden>＋ 加好友</button>
    </div>

    <!-- 作品墙 -->
    <section class="u-wall">
      <div class="u-wall-head">
        <div class="u-tabs" role="tablist" aria-label="画师内容">
          <button class="u-tab on" id="uTabWorks" type="button">作品</button>
          <button class="u-tab" id="uTabFav" type="button">收藏</button>
        </div>
        <span class="u-wall-en">GALLERY WALL</span>
      </div>

      <div class="u-grid" id="uWorks"></div>
      <div class="u-empty" id="uEmpty"><span class="lw-load"></span>正在读取…</div>
      <div class="u-empty" id="uFavEmpty" hidden></div>
      <button class="u-key u-more" id="uMoreBtn" type="button" hidden>查看更多</button>
    </section>

  </div>

  <!-- 送像素币 / 关注 / 网络错误等一次性提示 -->
  <div class="u-msg" id="uMsg" hidden></div>

</div>`

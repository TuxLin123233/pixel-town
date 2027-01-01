/**
 * 工坊（原「我的」）模板 —— 游戏化改版 v3
 * 工坊抬头 → 今日报到条 → 工具柜 → 舱室涂装 → 抽屉 → 作品 / 收藏 / 送出
 * 身份与余额统一由顶部驻站 HUD 展示；脚本依赖的旧 id 藏在 .ws-hidden 里。
 */
export const mineTemplate = `<div class="container mine-wrap ws-wrap">

  <router-link class="pl-back" id="mineBack" to="/workshop" hidden><svg class="bb-ico" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/><path d="M10 15V7H8v8zm2 2V5h-2v12z"/></svg> 返回工坊</router-link>

  <header class="ws-head">
    <h1 class="ws-title">工坊</h1>
    <span class="ws-en">WORKSHOP · BAY 05</span>
    <span class="ws-owner">锈娘看店</span>
    <router-link class="pl-icon-btn" to="/notifications" title="通知" aria-label="通知">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M9 2h6v2H9zM7 4h2v2H7zm8 0h2v2h-2zM5 6h2v7H5zm12 0h2v7h-2zM3 13h2v4H3zm16 0h2v4h-2z"/><path d="M3 15h18v2H3zm5 3h2v2H8zm6 0h2v2h-2zm-4 2h4v2h-4z"/></svg>
      <span class="pl-dot" id="lnkNotify"></span>
    </router-link>
    <router-link class="pl-icon-btn" to="/settings" title="设置" aria-label="设置">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M8 14H7v6H5v-6H2v-2h6v2Zm5 6h-2V10h2v10Zm9-2h-3v2h-2v-2h-1v-2h6v2Zm-3-4h-2V4h2v10ZM7 10H5V4h2v6Zm6-4h2v2H9V6h2V4h2v2Z"/></svg>
    </router-link>
  </header>

  <!-- 今日报到 -->
  <div class="ws-checkin" id="signCard">
    <span class="ci-tag">报到</span>
    <div class="ci-main"><b>连续 <span id="signTotal">0</span> 天</b><span class="ci-note" id="signTip"></span></div>
    <button class="pl-btn pl-btn-primary ws-sign-btn" id="signBtn" type="button">今日报到</button>
  </div>

  <!-- 工具柜 -->
  <section class="ws-shelf">
    <div class="ws-sec-title"><span>工具柜</span><small>TOOL RACK</small></div>
    <div class="ws-tools" id="toolShelf"><div class="ws-empty">正在打开工具柜…</div></div>
  </section>

  <!-- 舱室涂装 -->
  <section class="ws-shelf">
    <div class="ws-sec-title"><span>舱室涂装</span><small>LIVERY</small></div>
    <div class="ws-themes" id="themeShelf"><div class="ws-empty">正在调色…</div></div>
  </section>

  <!-- 抽屉：一行五个 -->
  <section class="pl-links ws-links">
    <div class="m-card" id="linkCard">
      <div class="pl-links-row m-links">
        <router-link class="pl-link m-link" to="/workshop/works">
          <span class="pl-link-ico ml-ico"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/></svg></span>
          <span class="ml-num" id="lnkWorks">0</span>
          <span class="pl-link-lab">作品</span>
        </router-link>
        <router-link class="pl-link m-link" to="/workshop/fav">
          <span class="pl-link-ico ml-ico"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z"/></svg></span>
          <span class="ml-num" id="lnkFav"></span>
          <span class="pl-link-lab">收藏</span>
        </router-link>
        <router-link class="pl-link m-link" to="/achieve">
          <span class="pl-link-ico ml-ico"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/></svg></span>
          <span class="ml-num" id="lnkAch"></span>
          <span class="pl-link-lab">成就</span>
        </router-link>
        <router-link class="pl-link m-link" to="/mail">
          <span class="pl-link-ico ml-ico"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M6 8h2v2H6zm2 2h2v2H8zm10-2h-2v2h2zm-2 2h-2v2h2zm-6 2h4v2h-4zM2 6h2v12H2zm18 0h2v12h-2zM4 4h16v2H4zm0 14h16v2H4z"/></svg></span>
          <span class="ml-num" id="lnkMail"></span>
          <span class="pl-link-lab">信箱</span>
        </router-link>
        <router-link class="pl-link m-link" to="/settings">
          <span class="pl-link-ico ml-ico"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M8 14H7v6H5v-6H2v-2h6v2Zm5 6h-2V10h2v10Zm9-2h-3v2h-2v-2h-1v-2h6v2Zm-3-4h-2V4h2v10ZM7 10H5V4h2v6Zm6-4h2v2H9V6h2V4h2v2Z"/></svg></span>
          <span class="ml-num"></span>
          <span class="pl-link-lab">设置</span>
        </router-link>
      </div>
    </div>
  </section>

  <!-- 作品 / 点赞 / 收藏 -->
  <section class="pl-works ws-works">
    <nav class="pl-segs" id="mineTabs" role="tablist" aria-label="工坊内容">
      <button class="pl-seg on" id="mineTabWorks" type="button" role="tab" aria-selected="true" aria-controls="mineGrid">作品</button>
      <button class="pl-seg" id="mineTabLiked" type="button" role="tab" aria-selected="false" aria-controls="likedGrid">点赞</button>
      <button class="pl-seg" id="mineTabFav" type="button" role="tab" aria-selected="false" aria-controls="favGrid">收藏</button>
    </nav>

    <div class="pl-tools m-card" id="mineCard">
      <div class="m-card-title">
        <span class="m-tip" id="mineTip"></span>
        <button class="lw-refresh" id="mineRefresh" type="button" data-label="刷新"></button>
      </div>
      <div class="mine-del-tip">右键（手机长按）任意一幅可以转发、保存或删掉它（删了找不回来）</div>
      <div class="mine-filter" id="mineFilter" hidden>
        <span class="mf-label">筛选</span>
        <div class="mf-chips" id="mineChips"></div>
      </div>
    </div>

    <div class="pl-grid mine-grid" id="mineGrid"></div>
    <div class="pl-empty ig-empty" id="mineEmpty"></div>
  </section>

  <div id="likedSlot">
    <div class="m-card" id="likedCard">
      <div class="m-card-title"><span class="m-tip" id="likedTip"></span></div>
      <div class="mine-grid" id="likedGrid"></div>
      <div class="ig-empty" id="likedEmpty"></div>
    </div>
    <div class="m-card" id="favCard">
      <div class="m-card-title"><span class="m-tip" id="favTip"></span></div>
      <div class="mine-grid" id="favGrid"></div>
      <div class="ig-empty" id="favEmpty"></div>
    </div>
  </div>

  <!-- 脚本读写但不上版面的旧节点（保住 id 兼容） -->
  <div class="ws-hidden" hidden>
    <div class="pl-me ws-me">
      <router-link class="pl-av" to="/avatar" id="meAv" title="画头像"><canvas id="meAvCanvas"></canvas></router-link>
      <div class="pl-me-main">
        <div class="pl-me-name" id="meName">未登录</div>
        <div class="pl-me-bio" id="meBio">点此写简介</div>
        <div class="pl-me-sub" id="meHeroSub">登录后同步像素币与成就</div>
        <div class="pl-me-lv" id="lvBarHost"></div>
      </div>
    </div>
    <div class="dust-num" id="dustNum">0</div>
    <span id="dustGot" hidden></span>
    <div id="signStreak">0</div>
    <div id="signWeek"></div>
    <div id="medals"></div>
    <div class="pl-nums-grid" id="statGrid"></div>
    <div id="statCard"><div id="sizeBars" hidden></div><div id="bestWork" hidden></div></div>
    <router-link to="/workshop/gifted" id="lnkLikedBtn"><span id="lnkLiked"></span></router-link>
    <router-link to="/chat" id="lnkChat"></router-link>
    <router-link to="/tasks" id="lnkTask"></router-link>
    <router-link to="/dustlog"></router-link>
    <button id="mineMore" type="button">加载更多</button>
  </div>

</div>`

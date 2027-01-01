/**
 * Gallery 视图的 HTML 模板 —— 设计语言 V2
 *
 * 布局：顶栏 → 画师条 → 筛选 ── 双列瀑布流 ── 加载哨兵 → 活动区 → 免责
 * 说明：gallery.js 按 id 取元素，模板里所有 id 必须保留。
 *       作品卡（.card）由 gallery.js 的 appendCards 动态生成，模板里没有。
 *       样式在 gallery-v2-styles.js（覆盖层），变量在 styles/pl-tokens.css。
 */

export const galleryTemplate = `<div class="container pl-page">
      <header class="pl-bar">
        <h1 class="pl-bar-title">陈列廊</h1>
        <span class="g-hall">GALLERY · HALL 01</span>
        <div id="count" class="pl-bar-sub">加载中…</div>
        <span class="pl-bar-spacer"></span>
        <router-link class="pl-icon-btn ig-bell" to="/notifications" aria-label="通知">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 2h6v2H9zM8 4h2v2H8zM6 6h2v8H6zm12-2h2v10h-2zM4 16h2v4H4zm14 0h2v4h-2zM7 19h10v2H7zM12 10h2v2h-2z"/></svg>
        </router-link>
      </header>

      <!-- 今日画师：一排方形头像，点进去看作者主页。由 gallery.js 填充 -->
      <div class="g-sec"><span>驻站画师</span><em>RESIDENTS</em></div>
      <div class="stories" id="stories"></div>

      <!-- 搜索 / 筛选：默认只留「当前筛选」这一行胶囊（无筛选时 chipRow 自带 hidden）。
           其余节点 gallery.js 要按 id 取，保留在 DOM 里。 -->
      <section class="finder" id="finder">
        <div class="search-row">
          <input class="search-input" id="searchInput" type="search" placeholder="搜作品名、作者或标签…" autocomplete="off">
          <button class="search-clear" id="searchClear" type="button" hidden></button>
          <button class="filter-toggle" id="filterToggle" type="button" aria-expanded="false">筛选<span class="filter-badge" id="filterBadge" hidden></span></button>
        </div>
        <div class="chip-row" id="chipRow" hidden></div>
        <div class="tag-cloud" id="tagCloud" hidden></div>

        <div class="filter-panel" id="filterPanel" hidden>
          <div class="fp-group" data-group="method">
            <span class="fp-label">画布</span>
            <div class="fp-chips" id="fpMethod"></div>
          </div>
          <div class="fp-group" data-group="size">
            <span class="fp-label">尺寸</span>
            <div class="fp-chips" id="fpSize"></div>
          </div>
          <div class="fp-group" data-group="range">
            <span class="fp-label">时间</span>
            <div class="fp-chips" id="fpRange"></div>
          </div>
          <div class="fp-group" data-group="sort">
            <span class="fp-label">排序</span>
            <div class="fp-chips" id="fpSort"></div>
          </div>
          <div class="fp-group" data-group="extra">
            <span class="fp-label">其它</span>
            <div class="fp-chips" id="fpExtra"></div>
          </div>
          <div class="fp-foot">
            <span class="fp-count" id="fpCount"></span>
            <button class="fp-reset" id="fpReset" type="button">全部重置</button>
          </div>
        </div>

        <!-- 分区标题（按画布类型分组时用） -->
        <div class="sec-bar" id="secBar" hidden></div>
      </section>

      <!-- 双列瀑布流：gallery.js 往 #gallery 里的两列（.pl-col）分配卡片 -->
      <div id="gallery" class="pl-masonry"></div>
      <div id="sentinel" class="status pl-sentinel">加载中…</div>
      <div id="status" class="status pl-sentinel" hidden></div>

      <section class="author-page" id="authorPage" hidden>
        <div class="author-head">
          <button class="author-back" id="authorBack" type="button">← 返回全部</button>
          <div class="author-id">
            <div class="author-av" id="authorAv"><span class="author-av-ph">?</span></div>
            <div class="author-id-txt">
              <span class="author-name" id="authorName"></span>
              <span class="author-bio" id="authorBio" hidden></span>
              <span class="author-count" id="authorCount"></span>
            </div>
          </div>
        </div>
        <div class="author-works" id="authorWorks"></div>
      </section>

      <section class="daily" id="dailyPanel" hidden>
        <div class="daily-head">
          <span class="daily-title">今日一题</span>
          <span class="daily-day" id="dailyDay"></span>
        </div>
        <div class="daily-theme">今日题目《<b id="dailyTheme"></b>》</div>
        <div class="daily-prompt" id="dailyPrompt"></div>
        <div class="daily-cta-row">
          <a class="daily-cta" id="dailyCta" href="/paint">去创作</a>
          <span class="daily-tip" id="dailyTip"></span>
        </div>
        <div class="daily-top" id="dailyTop"></div>
      </section>

      <section class="contest" id="contestPanel" hidden style="display:none!important">
        <div class="contest-head">
          <span class="contest-title">本周大赛</span>
          <span class="contest-badge" id="contestBadge">进行中</span>
        </div>
        <div class="contest-theme">本周主题《<b id="contestTheme"></b>》</div>
        <div class="contest-prompt" id="contestPrompt"></div>
        <div class="contest-meta" id="contestMeta"></div>
        <div class="contest-cta-row">
          <router-link class="contest-cta" to="/paint?contest=1">去创作参赛</router-link>
          <span class="contest-tip" id="contestTip"></span>
        </div>
        <div class="contest-top" id="contestTop"></div>
      </section>

      <section class="featured" id="featured" hidden style="display:none!important">
        <div class="featured-head">
          <span>佳作展示</span>
          <div class="range-tabs" id="rangeTabs">
            <button type="button" data-range="all" class="active">总榜</button>
            <button type="button" data-range="today">今日</button>
            <button type="button" data-range="week">本周</button>
          </div>
        </div>
        <div class="featured-sub" id="featuredSub">按收到的像素币排名 Top 5</div>
        <div class="featured-row" id="featuredRow"></div>
      </section>

      <section class="discover" id="discover">
        <div class="discover-head">
          <div class="discover-text">
            <b>发现</b>
            <i>随机翻出一件旧作品，给被时间埋掉的好东西一次机会</i>
          </div>
          <button class="discover-btn" id="discoverBtn" type="button">掷一个</button>
        </div>
        <div class="discover-body" id="discoverBody">
          <div class="discover-empty">手气不错的话，能翻出别人埋在底下的老画</div>
        </div>
      </section>

      <div class="disclaimer">
        以下作品均来自全网上传。全部作品仅支持预览，不可载入作画，请尊重原作者，切勿抄袭或直接提交他人作品。
        本画板仅用于个人学习与技术交流，上传者须对自己发布的内容负全部法律责任。
        <div class="disclaimer-report">发现违规内容？请联系微信 Tux123233 或邮箱 linsifan123233@petalmail.com 举报。</div>
      </div>
      <div class="copyright">© 2026 像素小镇 · 版权所有 · 作者 Lin Sifan</div>
    </div>

    <!-- 作品详情 · 展品卡（推倒旧「作品预览 / 评论」结构重写） -->
    <div class="preview-overlay" id="previewOverlay" hidden>
      <!-- preview-box 支持往下一拖关闭：评论多的时候不用去够右上角的按钮 -->
      <div class="preview-box exhibit" id="previewBox">
        <div class="preview-grab" aria-hidden="true"></div>
        <header class="preview-head">
          <span class="ex-h-l">
            <span class="ex-kicker">陈列廊 · 展品</span>
            <span class="preview-title" id="previewTitle">作品预览</span>
          </span>
          <button class="preview-close" id="previewClose" type="button">关闭</button>
        </header>

        <div class="preview-body" id="previewBody">

          <!-- 1. 展台：木框画作 -->
          <div class="ex-stage">
            <div class="preview-art" id="previewArt">
              <canvas id="previewCanvas" width="16" height="16" hidden></canvas>
              <img id="previewImg" alt="作品预览" draggable="false">
            </div>
          </div>

          <!-- 2. 铭牌：作者 + 简介 + 入档时间 -->
          <section class="ex-plaque">
            <div class="ex-plaque-top">
              <span class="preview-who">
                <span class="preview-av" id="previewAv"></span>
                <button class="preview-author-btn" id="previewAuthor" type="button"></button>
              </span>
              <button class="preview-report" id="previewReportUser" type="button" hidden>举报该用户</button>
            </div>
            <div class="preview-bio" id="previewBio" hidden></div>
            <div class="ex-plaque-foot">
              <span class="ex-foot-lab">入档</span>
              <span class="preview-time" id="previewTime"></span>
            </div>
          </section>

          <!-- 3. 操作键帽 -->
          <div class="preview-like ex-keys" aria-label="作品操作">
            <button class="like-btn" id="previewLike" type="button" title="送像素币给这幅画">送像素币 <span id="previewLikeCount">0</span></button>
            <button class="fav-btn" id="previewFav" type="button" title="收藏这幅画">收藏</button>
            <button class="vote-btn" id="previewVoteBtn" type="button" hidden>投一票</button>
            <button class="share-btn" id="previewShare" type="button">复制链接</button>
            <button class="share-btn" id="previewCard" type="button">卡片</button>
            <button class="share-btn" id="previewPaletteBtn" type="button" aria-expanded="false">用色</button>
            <button class="report-hold" id="previewReport" type="button">长按举报</button>
          </div>

          <!-- 4. 用色面板 -->
          <div class="pal-box ex-pal" id="previewPalette" hidden>
            <div class="pal-head">
              <span class="pal-title">这幅画用的颜色</span>
              <span class="pal-count" id="palCount"></span>
            </div>
            <div class="pal-grid" id="palGrid"></div>
            <div class="pal-tip">点任意色块即可复制它的色号</div>
          </div>

          <!-- 5. 留言板 -->
          <section class="cmt-box ex-cmts" id="cmtBox">
            <div class="cmt-head">
              <span class="cmt-title">站内留言</span>
              <button class="lw-refresh" id="cmtRefresh" type="button" data-label="刷新"></button>
            </div>
            <textarea class="cmt-in" id="cmtInput" maxlength="200" rows="2"
                      placeholder="说点什么…（登录后才能评论）"></textarea>
            <div class="cmt-act">
              <span class="cmt-count" id="cmtCount"></span>
              <button class="cmt-send" id="cmtSend" type="button" disabled>发表</button>
            </div>
            <button class="cmt-fold" id="cmtFold" type="button" aria-expanded="false">
              <span class="cmt-fold-ico">▼</span>
              <span id="cmtFoldTx">展开评论</span>
              <span class="cmt-fold-num" id="cmtFoldNum"></span>
            </button>
            <div class="cmt-scroll" id="cmtScroll" hidden>
              <div class="cmt-list" id="cmtList"></div>
              <button class="cmt-more" id="cmtMore" type="button" hidden></button>
            </div>
          </section>

          <div class="report-progress" id="reportProgress" hidden><i></i></div>
          <div class="preview-note">仅支持预览，不可载入作画。请勿抄袭或直接提交他人的作品。对着画右键（手机长按）可以转发或保存。</div>
        </div>
      </div>
    </div>

    <div class="card-overlay" id="reportOverlay" hidden>
      <div class="card-box report-box">
        <div class="card-head">
          <span class="card-title">举报作品</span>
          <button class="card-close" id="reportClose" type="button">取消</button>
        </div>
        <div class="report-reasons" id="reportReasons">
          <button class="report-reason" type="button" data-r="违法违规">违法违规</button>
          <button class="report-reason" type="button" data-r="色情低俗">色情低俗</button>
          <button class="report-reason" type="button" data-r="血腥暴力">血腥暴力</button>
          <button class="report-reason" type="button" data-r="辱骂攻击">辱骂攻击</button>
          <button class="report-reason" type="button" data-r="抄袭他人">抄袭他人</button>
          <button class="report-reason" type="button" data-r="广告诈骗">广告诈骗</button>
          <button class="report-reason" type="button" data-r="其他">其他</button>
        </div>
        <textarea class="report-note" id="reportNote" maxlength="200" placeholder="补充说明（选填）"></textarea>
        <div class="card-actions">
          <button class="card-btn" id="reportSubmit" type="button">提交举报</button>
        </div>
      </div>
    </div>

    <div class="card-overlay" id="cardOverlay" hidden>
      <div class="card-box">
        <div class="card-head">
          <span class="card-title">朋友圈小卡片</span>
          <button class="card-close" id="cardClose" type="button">关闭</button>
        </div>
        <img id="cardImg" alt="分享卡片">
        <div class="card-actions">
          <a id="cardDownload" class="card-btn" href="#" download="guangyu-card.png">保存图片</a>
        </div>
        <div class="card-note">长按图片也能保存到相册，发到朋友圈秀一秀吧～</div>
      </div>
    </div>`

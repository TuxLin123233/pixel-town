/**
 * 设置页 —— 像素游戏风重写版（2027-01）
 * 结构：gp 抬头 → 新手指引 / 作者的话（折叠面板）→ 外观、画板布局、进阶功能、
 * 启动与导航、版本更新、更多、联系、咖啡、邀请、致谢、友链、声明。
 * views/settings.js 依赖的 id / 动态类名（radio-chip、theme-pick、order-item 等）全部保留。
 */

export const settingsTemplate = `<div class="gp-wrap st-wrap">

  <header class="gp-top">
    <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
    <div class="gp-title-wrap">
      <h1 class="gp-title">设置</h1>
      <span class="gp-en">SETTINGS · CONSOLE</span>
    </div>
  </header>

  <details class="gp-panel st-fold" id="guideBox">
    <summary class="gp-panel-head st-sum">
      <span class="gp-panel-title">新手指引</span>
      <span class="gp-panel-en">START HERE</span>
      <span class="gp-panel-r st-caret">⌄</span>
    </summary>
    <div class="st-body">
      <div class="st-lead">
        <b>第一次来？两分钟看完这个网站能做什么</b>
        <i>像素小镇 · 接委托、画画、点亮长夜航道</i>
      </div>
      <div class="guide-grid">
        <div class="g-item">
          <b>一个人画</b>
          <i>16 / 32 / 64 三种尺寸，32 色彩板，橡皮、颜料桶、取色器、镜像、草稿槽，随时导出 PNG。</i>
        </div>
        <div class="g-item">
          <b>接委托</b>
          <i>站里的居民会把画不出来的东西托付给你，画完交付能拿星币和像素币。</i>
        </div>
        <div class="g-item">
          <b>照片变像素</b>
          <i>用「像素相机」把照片一键转成像素画，再手动改几笔就是你的作品。</i>
        </div>
        <div class="g-item">
          <b>发到展厅</b>
          <i>作品挂上陈列廊，别人可以送你像素币、收藏，还能生成分享小卡片。</i>
        </div>
        <div class="g-item">
          <b>解锁工具和涂装</b>
          <i>星币认领工具柜，像素币解锁舱室涂装；完成委托还能点亮主灯。</i>
        </div>
      </div>
      <div class="guide-tips">
        <b>三个上手小提示</b>
        <ul>
          <li>画错了按 <kbd>↩</kbd> 撤销；手机上也可以直接点工具栏的撤销。</li>
          <li>点底部「展厅」看看别人画了什么，喜欢的可以送像素币。</li>
          <li>不想被复杂界面打扰？到下面「画板布局」里把用不到的都关掉。</li>
        </ul>
      </div>
      <button class="gp-key gp-key-gold st-wide" id="guideClose" type="button">我知道了，开始画画</button>
    </div>
  </details>

  <details class="gp-panel st-fold" id="authorNote">
    <summary class="gp-panel-head st-sum">
      <span class="gp-panel-title">作者的话</span>
      <span class="gp-panel-en">A NOTE FROM THE AUTHOR</span>
      <span class="gp-panel-r st-caret">⌄</span>
    </summary>
    <div class="st-body st-prose">
      <p class="an-p">
        「像素小镇」里的每一行代码、每一处界面，都是我借助 AI 一个字一个字搭出来的。
        说实话，一个人做完整点的东西很难，这个网站能走到今天，很大程度上靠的是 AI 帮我扛下了大部分的活。
      </p>
      <p class="an-p">
        也正因为这样，它更新得很慢。AI 本身要花钱调用接口，而我没有太多经费去长期承担这笔开销；
        加上我还要同时维护灯板那一端，能挤出来做网站的时间就非常有限。
        所以它不是被弃置了，而是真的<b>有心无力</b>——我不想随便糊弄你们，更不想让 AI 写出自己都看不懂的代码。
      </p>
      <p class="an-p an-quote">
        做这个网站，其实是为了圆我自己一个很小的愿望：<b>拥有一个真正属于自己的、能和朋友实时互动的小网站。</b><br />
        不是玩完就走的应用，不是关掉就消失的网页，而是一个我说了算、你也随时能来的地方。
        现在的它已经做到了——你们能一起画同一块画布，能看到彼此的笔迹，这就是我当初想要的全部。
      </p>
      <p class="an-p">
        继续维护它需要服务器和接口的钱。如果它陪你画过几次画，你愿意给我一点支持，
        它就能安稳地多运行一段时间，我也更有底气慢慢把想做的都补上。
      </p>
      <p class="an-p an-last">
        当然，赞助完全出于自愿，不给也一点都不影响使用。谢谢每一个愿意留下来画画的人。
      </p>
    </div>
  </details>

  <!-- 外观 -->
  <section class="gp-panel st-sec">
    <button class="gp-panel-head st-fold-head" id="foldLook" type="button" aria-expanded="true">
      <span class="gp-panel-title">外观</span>
      <span class="gp-panel-en">APPEARANCE</span>
      <span class="gp-panel-r st-caret">⌄</span>
    </button>
    <div class="st-body" id="foldLookBody">
      <div class="st-row">
        <div class="st-row-main">
          <div class="st-lab">深色模式</div>
          <div class="st-desc">适合在夜里画画，保护眼睛</div>
        </div>
        <input class="switch" id="darkSwitch" type="checkbox" role="switch">
      </div>

      <div class="st-row st-row-col">
        <div class="st-row-top">
          <div class="st-row-main">
            <div class="st-lab">动画强度</div>
            <div class="st-desc">动效越多越费电、低端机上越容易掉帧。卡就往左调</div>
          </div>
          <span class="st-val" id="animLvVal">标准</span>
        </div>
        <div class="radio-row" id="animLvRow">
          <button class="radio-chip" type="button" data-animlv="off">关闭</button>
          <button class="radio-chip" type="button" data-animlv="low">省电</button>
          <button class="radio-chip" type="button" data-animlv="std">标准</button>
          <button class="radio-chip" type="button" data-animlv="rich">丰富</button>
        </div>
        <div class="anim-lv-tip" id="animLvTip"></div>
      </div>

      <div class="st-row">
        <div class="st-row-main">
          <div class="st-lab">提示音效 <span id="sfxWaveHost"></span></div>
          <div class="st-desc">点按钮时的轻响，比如保存成功那声「叮」</div>
        </div>
        <input class="switch" id="sfxSwitch" type="checkbox" role="switch">
      </div>

      <div class="st-row st-row-col">
        <div class="st-row-top">
          <div class="st-row-main">
            <div class="st-lab">音效音量</div>
            <div class="st-desc">松开手指试听一下，嫌吵就调小</div>
          </div>
          <span class="st-val" id="sfxVolVal">80%</span>
        </div>
        <input class="slider" id="sfxVolSlider" type="range" min="0" max="100" step="5" value="80" aria-label="音效音量">
        <div class="slider-presets" id="sfxVolPresets">
          <button type="button" data-v="0">静音</button>
          <button type="button" data-v="30">轻</button>
          <button type="button" data-v="60">适中</button>
          <button type="button" data-v="80">默认</button>
          <button type="button" data-v="100">最大</button>
        </div>
      </div>

      <div class="st-row st-row-col">
        <div class="st-lab">配色主题</div>
        <div class="st-desc">给小镇换一身衣裳</div>
        <div class="theme-groups" id="themePicks"></div>
        <div class="theme-hint" id="themeNameHint">点一下即可切换</div>
      </div>
    </div>
  </section>

  <!-- 画板布局 -->
  <section class="gp-panel st-sec">
    <button class="gp-panel-head st-fold-head" id="layFold" type="button" aria-expanded="false">
      <span class="gp-panel-title">画板布局</span>
      <span class="gp-panel-en">STUDIO LAYOUT</span>
      <span class="gp-panel-r"><span class="st-count" id="layCount"></span><span class="st-caret">⌄</span></span>
    </button>
    <div class="st-body" id="layFoldBody" hidden>
      <p class="st-desc">调整画板上显示哪些区域，让画布更大、界面更清爽。</p>
      <label class="st-check st-all">
        <input type="checkbox" id="layAllOn">
        <span class="st-check-body"><b>全部显示</b><i>一键恢复默认</i></span>
      </label>
      <div class="lay-child" id="layBox"></div>
    </div>
  </section>

  <!-- 进阶功能 -->
  <section class="gp-panel st-sec">
    <button class="gp-panel-head st-fold-head" id="featFold" type="button" aria-expanded="false">
      <span class="gp-panel-title">进阶功能</span>
      <span class="gp-panel-en">EXPERIMENTS</span>
      <span class="gp-panel-r"><span class="st-count" id="featCount"></span><span class="st-caret">⌄</span></span>
    </button>
    <div class="st-body" id="featFoldBody" hidden>
      <p class="st-desc">未解锁的功能要先在工坊工具柜用星币 / 像素币解锁，解锁后才会在画室出现；已解锁的还能在这里单独开关。只影响这台设备。</p>
      <div id="featBox"></div>
      <div class="feat-all">
        <button class="gp-key" id="featAllOff" type="button">全部关闭</button>
        <button class="gp-key" id="featAllOn" type="button">全部开启</button>
      </div>
    </div>
  </section>

  <!-- 启动与导航 -->
  <section class="gp-panel st-sec">
    <button class="gp-panel-head st-fold-head" id="foldNav" type="button" aria-expanded="true">
      <span class="gp-panel-title">启动与导航</span>
      <span class="gp-panel-en">START &amp; DOCK</span>
      <span class="gp-panel-r st-caret">⌄</span>
    </button>
    <div class="st-body" id="foldNavBody">
      <div class="st-row st-row-col">
        <div class="st-lab">启动时打开</div>
        <div class="st-desc">每次打开小镇，先把你放到哪儿</div>
        <div class="radio-row" id="entranceRow"></div>
      </div>
      <div class="st-row st-row-col">
        <div class="st-lab">导航栏位置</div>
        <div class="st-desc">摆在屏幕下边还是上边，切完立刻生效</div>
        <div class="radio-row" id="navPosRow"></div>
      </div>
      <div class="st-row st-row-col">
        <div class="st-lab">导航栏顺序</div>
        <div class="st-desc">点一下换位置，怎么顺手怎么排</div>
        <div class="order-list" id="navOrderList"></div>
      </div>
    </div>
  </section>

  <!-- 版本与更新 -->
  <section class="gp-panel st-sec">
    <div class="gp-panel-head">
      <span class="gp-panel-title">版本与更新</span>
      <span class="gp-panel-en">VERSION</span>
    </div>
    <div class="st-body">
      <div class="upd-top">
        <div class="upd-main">
          <div class="st-desc">当前版本</div>
          <div class="upd-ver" id="updVer">读取中…</div>
        </div>
        <button class="gp-key gp-key-gold" id="updBtn" type="button">刷新到最新版</button>
      </div>
      <p class="upd-note" id="updNote">界面还是老样子、新功能没出现？点右边重新拉取一次最新代码。草稿、登录和设置都不会丢。</p>
    </div>
  </section>

  <!-- 更多 -->
  <section class="gp-panel st-sec">
    <div class="gp-panel-head">
      <span class="gp-panel-title">更多</span>
      <span class="gp-panel-en">MORE</span>
    </div>
    <div class="st-body st-links">
      <router-link class="st-entry" to="/terms">
        <span class="st-entry-main"><b>使用条款</b><i>服务性质、禁止事项与责任划分</i></span>
        <span class="st-entry-arrow">›</span>
      </router-link>
      <router-link class="st-entry" to="/copyright">
        <span class="st-entry-main"><b>版权声明与侵权投诉</b><i>权利人可以在这里提交通知 · 48 小时内处理</i></span>
        <span class="st-entry-arrow">›</span>
      </router-link>
      <router-link class="st-entry" to="/changelog">
        <span class="st-entry-main"><b>更新日志</b><i>看看像素小镇最近又更新了什么</i></span>
        <span class="st-entry-arrow">›</span>
      </router-link>
      <router-link class="st-entry" to="/faq">
        <span class="st-entry-main"><b>常见问题</b><i>为什么没有 128×128？以及其他说明</i></span>
        <span class="st-entry-arrow">›</span>
      </router-link>
    </div>
  </section>

  <!-- 联系与社区 -->
  <section class="gp-panel st-sec">
    <div class="gp-panel-head">
      <span class="gp-panel-title">联系与社区</span>
      <span class="gp-panel-en">CONTACT</span>
    </div>
    <div class="st-body st-links">
      <router-link class="st-entry" to="/mod">
        <span class="st-entry-main"><b>审核记录</b><i>我下架过哪些作品 · 误下架可以一键恢复</i></span>
        <span class="st-entry-arrow">›</span>
      </router-link>
      <router-link class="st-entry" to="/faq">
        <span class="st-entry-main"><b>问题反馈</b><i>微信 Tux123233 · 邮箱 linsifan123233@petalmail.com</i></span>
        <span class="st-entry-arrow">›</span>
      </router-link>
    </div>
  </section>

  <!-- 邀请好友 -->
  <section class="gp-panel st-sec">
    <div class="gp-panel-head">
      <span class="gp-panel-title">邀请好友</span>
      <span class="gp-panel-en">INVITE</span>
    </div>
    <div class="st-body">
      <div class="credit-card" id="inviteCard" hidden>
        <p class="st-desc">好友用你的邀请码注册，他立得 <b>20</b> 像素币；好友发布第一幅作品，你立得 <b>100</b> 像素币。</p>
        <div class="st-desc">你的专属邀请码</div>
        <div class="invite-code" id="inviteCode">·······</div>
        <button class="gp-key gp-key-gold st-wide" id="inviteCopy" type="button">复制邀请链接</button>
        <div class="invite-stat" id="inviteStat"></div>
        <div class="invite-bind" id="inviteBindBox" hidden>
          <div class="st-desc">有人邀请你来小镇？填上他的邀请码（只能绑定一次，不可更改）</div>
          <div class="invite-bind-row">
            <input class="invite-bind-input" id="inviteBindInput" maxlength="7" type="text" autocomplete="off" placeholder="7 位邀请码">
            <button class="gp-key" id="inviteBindBtn" type="button">绑定</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 请作者喝杯咖啡 -->
  <section class="gp-panel st-sec">
    <div class="gp-panel-head">
      <span class="gp-panel-title">请作者喝杯咖啡</span>
      <span class="gp-panel-en">TIP JAR</span>
    </div>
    <div class="st-body">
      <div class="qr-row">
        <div class="qr-item">
          <img src="/images/alipay-code.jpg" alt="支付宝收款码">
          <b>支付宝</b>
        </div>
        <div class="qr-item">
          <img src="/images/tip-code.jpg" alt="微信赞赏码">
          <b>微信</b>
        </div>
      </div>
      <!-- 措辞是刻意这么写的，别改回「赞赏作品」那类说法。 -->
      <p class="qr-note">
        这是给作者个人的自愿赠与，用来贴补服务器和域名开销。<br>
        <b>与站内任何作品、任何功能都没有关系</b>，也不会因此获得任何特权或授权。<br>
        不给也完全不影响使用 —— 像素小镇一直免费，以后也是。
      </p>
    </div>
  </section>

  <!-- 致谢 -->
  <section class="gp-panel st-sec">
    <div class="gp-panel-head">
      <span class="gp-panel-title">致谢</span>
      <span class="gp-panel-en">CREDITS</span>
    </div>
    <div class="st-body st-links">
      <a class="st-entry" href="https://pixelarticons.com/" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>Pixelarticons</b><i>本站的扁平像素图标 · MIT License</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
      <a class="st-entry" href="https://gamersounds.com/" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>gamersounds.com</b><i>十个音效文件 · 免费游戏音效素材</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
      <a class="st-entry" href="https://github.com/Konsheng/Sensitive-lexicon" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>Sensitive-lexicon</b><i>内容安全词库 · MIT License</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
      <a class="st-entry" href="https://opencode.ai" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>OpenCode</b><i>本站代码编写工具</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
      <a class="st-entry" href="https://github.com/deepseek-ai/deepseek-harness" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>DeepSeek Harness</b><i>本站的开发工具链</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
      <a class="st-entry" href="https://www.linux.org" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>Linux</b><i>本站的开发环境</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
      <p class="credit-note">本项目源码与词库均遵循各自许可证要求，词库仅在服务端用于发布内容校验。</p>
    </div>
  </section>

  <!-- 友链 -->
  <section class="gp-panel st-sec">
    <div class="gp-panel-head">
      <span class="gp-panel-title">友链</span>
      <span class="gp-panel-en">FRIENDS</span>
    </div>
    <div class="st-body st-links">
      <a class="st-entry" href="https://www.fayederolex.top" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>Fayeder Olex</b><i>www.fayederolex.top</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
      <a class="st-entry" href="https://blog.ltx88.icu" target="_blank" rel="noopener noreferrer">
        <span class="st-entry-main"><b>ltx88 blog</b><i>blog.ltx88.icu</i></span>
        <span class="st-entry-arrow">›</span>
      </a>
    </div>
  </section>

  <p class="st-notice">
    本画板仅用于个人学习与技术交流。请勿上传、绘制、发布任何违反中华人民共和国法律法规的内容。
    上传者须对自己发布的内容负全部法律责任。本平台有权在不事先通知的情况下删除违规内容，并保留追究法律责任的权利。
  </p>
  <p class="st-copyright">© 2026 像素小镇 · 版权所有 · 作者 Lin Sifan</p>
</div>`

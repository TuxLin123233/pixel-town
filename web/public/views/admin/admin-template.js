/**
 * Admin 视图的HTML 模板（像素游戏风重写，保留全部 JS 绑定 id）
 * 主文件通过 import 引入：见 views/admin.js 顶部。
 */

export const adminTemplate = `<div class="gp-wrap adm-wrap">
  <header class="gp-top">
    <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
    <div class="gp-title-wrap">
      <h1 class="gp-title">维护站务</h1>
      <span class="gp-en">STATION ADMIN</span>
    </div>
  </header>

  <section class="gp-panel">
    <div class="gp-panel-head">
      <span class="gp-panel-title">维护者职责</span>
      <span class="gp-panel-en">DUTIES</span>
    </div>
    <div class="gp-panel-body">
      <p class="adm-lead">像素小镇是大家共同的家，社区的和谐需要每一位热心用户共同守护。</p>
      <ul class="roles">
        <li>在展厅作品里直接审核，发现违规内容点<b>「暂时下架」</b>并填一句原因</li>
        <li><b>不能直接删除作品</b> —— 下架只是暂时不显示，作品本体不动，由作者决定是否真删</li>
        <li>可以<b>恢复</b>自己或其他审核员误下架的作品</li>
        <li>发现其他审核员滥用职权，可以直接<b>举报</b></li>
        <li>审核员<b>没有封号权力</b>；滥用职权会被暂停审核资格</li>
      </ul>
    </div>
  </section>

  <section class="gp-panel" id="loginCard">
    <div class="gp-panel-head">
      <span class="gp-panel-title">维护者口令</span>
      <span class="gp-panel-en">ACCESS KEY</span>
    </div>
    <div class="gp-panel-body adm-login">
      <input id="passInput" type="password" placeholder="请输入维护者口令" autocomplete="off">
      <button class="gp-key gp-key-gold" id="enterBtn" type="button">进入维护面板</button>
    </div>
  </section>

  <div id="panel" hidden>
    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">审核员名单</span>
        <span class="gp-panel-en">MODERATORS</span>
        <span class="gp-panel-r" id="modCount"></span>
      </div>
      <div class="gp-panel-body">
        <div id="modList" class="mod-list"><div class="empty">读取中…</div></div>
        <div class="mod-add">
          <input id="modUid" type="text" placeholder="要任命的用户 ID" autocomplete="off">
          <input id="modName" type="text" placeholder="显示名（可留空）" autocomplete="off">
          <button id="modAdd" type="button" class="gp-key">任命为审核员</button>
        </div>
        <div class="hint">审核员只能<b>暂时下架</b>作品，不能删除、不能封号。下架原因必填，你在这里决定是恢复还是真删。</div>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">待处理下架</span>
        <span class="gp-panel-en">PENDING TAKEDOWN</span>
        <span class="gp-panel-r" id="pendCount"></span>
      </div>
      <div class="gp-panel-body">
        <div id="pendList" class="mod-list"><div class="empty">读取中…</div></div>
        <div class="hint">「恢复显示」会撤销下架，作品原样回到展厅；「永久删除」不可撤销。</div>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">审核员举报</span>
        <span class="gp-panel-en">MOD REPORTS</span>
        <span class="gp-panel-r" id="repCount"></span>
      </div>
      <div class="gp-panel-body">
        <div id="repList" class="mod-list"><div class="empty">读取中…</div></div>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">最新展厅作品</span>
        <span class="gp-panel-en">LATEST WORK</span>
      </div>
      <div class="gp-panel-body">
        <div class="latest" id="latestWrap">
          <div class="empty">暂无数据</div>
        </div>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">用户举报</span>
        <span class="gp-panel-en">USER REPORTS</span>
        <span class="gp-panel-r rp-count" id="reportCount"></span>
      </div>
      <div class="gp-panel-body">
        <div id="reportList"><div class="empty">暂无举报</div></div>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">违规作品清理</span>
        <span class="gp-panel-en">CLEANUP · LATEST 10</span>
      </div>
      <div class="gp-panel-body">
        <div id="entryList"></div>
        <button class="clean-blank gp-key" id="cleanBlankBtn" type="button">清理空白作品</button>
        <div class="hint">空白作品是整幅纯白、什么都没画的画。清理会从社区历史里永久删除它们，不可恢复。</div>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">账号封禁</span>
        <span class="gp-panel-en">BANS</span>
        <span class="gp-panel-r rp-count" id="banCount"></span>
      </div>
      <div class="gp-panel-body">
        <div class="ban-lookup">
          <input id="banName" type="text" placeholder="输入用户名查 uid" autocomplete="off">
          <button id="banFindBtn" type="button" class="gp-key">查找</button>
        </div>
        <div id="banTarget"></div>
        <div id="banList"><div class="empty">加载中…</div></div>
        <p class="ban-hint">封禁会立即生效：对方已登录的设备上，签到、送像素币、发布作品都会被拒绝，直到解封。登录凭证本身不销毁，所以解封后无需重新登录。</p>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">赠送像素币</span>
        <span class="gp-panel-en">GRANT PIXEL COINS</span>
      </div>
      <div class="gp-panel-body">
        <div class="ban-lookup">
          <input id="grantName" type="text" placeholder="输入用户名" autocomplete="off">
          <input id="grantAmt" type="number" value="100" step="1" class="adm-amt" aria-label="数量">
          <button id="grantBtn" type="button" class="gp-key">赠送</button>
        </div>
        <div id="grantOut"></div>
        <p class="ban-hint">按用户名直接加减像素币，正数增加、负数扣减，单次上限 10 万。正数会同时计入对方「累计收到」。这里不会代替对方发信，需要通知的话在下面举报/信件里说明。</p>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">信箱发布</span>
        <span class="gp-panel-en">BROADCAST MAIL</span>
      </div>
      <div class="gp-panel-body">
        <div class="mail-form">
          <div class="mail-row">
            <input id="mailIcon" type="text" value="" maxlength="4" class="adm-icon" aria-label="图标">
            <input id="mailTitle" type="text" maxlength="40" placeholder="标题，例如：国庆活动开启" aria-label="标题">
          </div>
          <textarea id="mailBody" maxlength="300" rows="4" placeholder="正文，可以写多行" aria-label="正文"></textarea>
          <div class="mail-row">
            <input id="mailDust" type="number" value="0" min="0" step="1" class="adm-amt" aria-label="像素币数量">
            <input id="mailTo" type="text" placeholder="收件人用户名（留空 = 全体）" autocomplete="off" aria-label="收件人">
            <button id="mailPubBtn" type="button" class="gp-key gp-key-gold">发布</button>
          </div>
        </div>
        <div id="mailOut"></div>
        <div id="admMailList" class="adm-mail-list"><div class="empty">加载中…</div></div>
        <p class="ban-hint">留空收件人就是<b>广播</b>：所有人下次打开信箱时收到，<b>之后注册的新号也会收到</b>，每人每封只收一次。填用户名则只投给那一个人。像素币填 0 是纯公告，填数字就是可领取的奖励。</p>
      </div>
    </section>

    <section class="gp-panel">
      <div class="gp-panel-head">
        <span class="gp-panel-title">紧急处置</span>
        <span class="gp-panel-en">EMERGENCY</span>
      </div>
      <div class="gp-panel-body">
        <div class="card-text">若社区出现大面积违规内容，可一键清空全部作品。此操作不可恢复，请务必慎重。</div>
        <button class="clear gp-key" id="clearAllBtn" type="button">一键清空全部作品</button>
      </div>
    </section>

    <button class="logout gp-key" id="logoutBtn" type="button">退出维护面板</button>
  </div>

  <div class="adm-foot">维护者需为自己的操作负责 · 所有操作仅用于维护社区安全与稳定<br>© 2026 像素小镇 · 作者 Lin Sifan</div>
</div>`

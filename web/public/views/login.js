import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 登录 / 注册页
// 设计：白底（跟随主题，深色时为深色以保证可读），正中只有一个框，登录与注册在同一张卡里切换。
// 凭证是无状态签名令牌（服务端用 AUTH_SECRET 签发），存在本机，换设备用同样账号密码登录即可。
const TOKEN_KEY = 'lw-token'
const USER_KEY = 'lw-user'

export default {
  title: '登录',
  css: `
      .auth-page {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 24px 16px calc(24px + env(safe-area-inset-bottom, 0px));
        box-sizing: border-box;
      }
      .auth-box {
        width: 100%;
        max-width: 372px;
        background: var(--pl-surface);
        border: 1px solid var(--pl-line-2);
        border-radius: 3px;
        box-shadow: 3px 3px 0 rgba(31, 28, 23, 0.12);
        overflow: hidden;
      }
      html[data-mood='dark'] .auth-box { box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.32); }
      .auth-mast {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 12px;
        background: #1f1c17;
        border-bottom: 1px solid var(--pl-gold);
      }
      html[data-mood='dark'] .auth-mast { background: #0e1015; }
      .auth-mast b { font-family: var(--pl-font-pixel); font-size: 12px; font-weight: 400; color: #f7f0de; letter-spacing: .06em; }
      .auth-mast span { font-family: var(--pl-font-pixel); font-size: 8px; color: #8a7f6a; letter-spacing: .12em; }
      .auth-inner { padding: 18px 18px 14px; }
      .auth-logo { display: none; }
      .auth-title {
        margin: 0 0 4px;
        font-family: var(--pl-font-pixel);
        font-size: 20px;
        font-weight: 400;
        line-height: 1.3;
        color: var(--pl-text);
        text-align: left;
      }
      .auth-sub {
        font-size: 11px;
        color: var(--pl-text-2);
        line-height: 1.7;
        margin-bottom: 14px;
        text-align: left;
      }
      .auth-tabs {
        display: flex;
        margin-bottom: 14px;
        border: 1px solid var(--pl-line-2);
        border-radius: 2px;
        background: var(--pl-surface);
        overflow: hidden;
      }
      .auth-tab {
        flex: 1;
        height: 32px;
        padding: 0;
        border: 0;
        border-right: 1px solid var(--pl-line);
        border-radius: 0;
        background: transparent;
        color: var(--pl-text-3);
        font-family: var(--pl-font-pixel);
        font-size: 11px;
        cursor: pointer;
      }
      .auth-tab:last-child { border-right: 0; }
      .auth-tab.on { background: var(--pl-gold); color: var(--pl-gold-ink); }

      .auth-field { margin-bottom: 11px; }
      .auth-label {
        display: block;
        font-size: 11px;
        color: var(--pl-text-2);
        margin-bottom: 4px;
      }
      .auth-label-tip { color: var(--pl-gold); }
      .auth-input {
        width: 100%;
        height: 42px;
        box-sizing: border-box;
        padding: 0 10px;
        border: 1px solid var(--pl-line-2);
        border-radius: 2px;
        background: var(--pl-bg);
        color: var(--pl-text);
        font-size: 13px;
        font-family: var(--pl-font-ui);
        outline: none;
        -webkit-appearance: none;
        appearance: none;
      }
      .auth-input:focus { border-color: var(--pl-gold); }
      .auth-input::placeholder { color: var(--pl-text-3); }

      .auth-btn {
        width: 100%;
        height: 42px;
        margin-top: 4px;
        border: 1px solid #8f5c0d;
        border-bottom-width: 3px;
        border-radius: 3px;
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-pixel);
        font-size: 13px;
        cursor: pointer;
      }
      .auth-btn:active { transform: translateY(1px); border-bottom-width: 2px; }
      .auth-btn:disabled { opacity: .55; cursor: default; }

      .auth-msg {
        margin-top: 10px;
        min-height: 16px;
        font-size: 11px;
        line-height: 1.5;
        text-align: center;
        color: var(--pl-text-2);
      }
      .auth-msg.err { color: var(--pl-red); }
      .auth-msg.ok { color: var(--pl-green); }

      .auth-hint {
        margin-top: 13px;
        padding: 9px 10px;
        border: 1px dashed var(--pl-line);
        border-radius: 2px;
        background: var(--pl-bg);
        font-size: 10.5px;
        color: var(--pl-text-3);
        line-height: 1.75;
      }
      .auth-guest {
        margin-top: 12px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .auth-guest a {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 38px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-bottom: 3px solid var(--pl-line-2);
        border-radius: 3px;
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-pixel);
        font-size: 11px;
        text-decoration: none;
      }
      .auth-guest a:active { transform: translateY(1px); border-bottom-width: 2px; }

      .auth-done { text-align: center; padding: 6px 0 4px; }
      .auth-done .ad-ico { font-size: 34px; }
      .auth-done .ad-name {
        margin: 8px 0 3px;
        font-family: var(--pl-font-pixel);
        font-size: 17px;
        color: var(--pl-text);
      }
      .auth-done .ad-sub { margin-bottom: 16px; font-size: 11px; color: var(--pl-text-2); }
      .auth-done .auth-btn + .auth-btn {
        margin-top: 9px;
        background: var(--pl-surface);
        border-color: var(--pl-line-2);
        border-bottom-color: var(--pl-line-2);
        color: var(--pl-text-2);
      }
      .auth-foot {
        padding: 10px 12px;
        border-top: 1px solid var(--pl-line);
        background: var(--pl-bg);
        text-align: center;
        font-size: 11px;
      }
      .auth-foot a {
        color: var(--pl-text-2);
        text-decoration: none;
        font-family: var(--pl-font-pixel);
        font-size: 10px;
      }

  `,
  template: `<div class="auth-page">
    <div class="auth-box">
      <div class="auth-mast">
        <b>像素小镇 · 驻站通行证</b>
        <span>STATION PASS</span>
      </div>
      <div class="auth-inner">
        <div id="authForm">
          <div class="auth-logo">
            <img class="al-mark" src="/icons/icon-192.png" alt="像素小镇">
          </div>
          <div class="auth-title" id="authTitle">欢迎回到小镇</div>
          <div class="auth-sub" id="authSub">登录后，你的画、像素币和连续签到都跟着账号走，换台设备也在</div>

          <div class="auth-tabs">
            <button class="auth-tab on" id="tabLogin" type="button">登录</button>
            <button class="auth-tab" id="tabRegister" type="button">注册</button>
          </div>

          <div class="auth-field">
            <label class="auth-label" for="authName">用户名</label>
            <input class="auth-input" id="authName" type="text" maxlength="16"
                   autocomplete="username" placeholder="2~16 位，可用中文">
          </div>
          <div class="auth-field">
            <label class="auth-label" for="authPw">密码</label>
            <input class="auth-input" id="authPw" type="password" maxlength="64"
                   autocomplete="current-password" placeholder="至少 8 位，含字母和数字">
          </div>
          <div class="auth-field" id="pw2Field" hidden>
            <label class="auth-label" for="authPw2">确认密码</label>
            <input class="auth-input" id="authPw2" type="password" maxlength="64"
                   autocomplete="new-password" placeholder="再输一次">
          </div>
          <div class="auth-field" id="inviteField" hidden>
            <label class="auth-label" for="authInvite">邀请码 <span class="auth-label-tip">选填 · 填了立得 20 像素币</span></label>
            <input class="auth-input" id="authInvite" type="text" maxlength="7"
                   autocomplete="off" placeholder="好友的邀请码，没有可不填"
                   style="text-transform:uppercase;letter-spacing:2px">
          </div>

          <button class="auth-btn" id="authGo" type="button">登录</button>
          <div class="auth-msg" id="authMsg"></div>

          <div class="auth-hint" id="authHint">
            为什么要账号？<br />
            以前每台设备只有一串记不住的乱码，换设备就再也管不了自己发过的作品。<br />
            换成账号后：作品归属跟着你走，签到和像素币跨设备同步。
          </div>

          <div class="auth-guest" id="authGuest">
            <router-link to="/paint">先画一幅 →</router-link>
            <router-link to="/gallery">先逛逛展厅 →</router-link>
          </div>
        </div>

        <div class="auth-done" id="authDone" hidden>
          <div class="ad-ico"></div>
          <div class="ad-name" id="adName"></div>
          <div class="ad-sub" id="adSub"></div>
          <button class="auth-btn" id="authMine" type="button">去「我的」</button>
          <button class="auth-btn" id="authOut" type="button">退出登录</button>
        </div>
      </div>

      <div class="auth-foot">
        <router-link to="/">← 返回像素小镇</router-link>
      </div>
    </div>
  </div>`,
  mounted() {
    const $ = (id) => document.getElementById(id)
    let isRegister = false
    let busy = false
    /* 被登录闸门送过来时带着 ?next=原页面，登录成功后直接送回去 */
    let nextPath = ''
    try {
      const n = new URLSearchParams(location.search).get('next') || ''
      if (n.charAt(0) === '/' && n.charAt(1) !== '/' && !n.startsWith('/login')) nextPath = n
    } catch (e) {}

    function say(msg, kind) {
      const el = $('authMsg')
      el.textContent = msg || ''
      el.className = 'auth-msg' + (kind ? ' ' + kind : '')
    }

    function setMode(reg) {
      isRegister = reg
      $('tabLogin').classList.toggle('on', !reg)
      $('tabRegister').classList.toggle('on', reg)
      $('pw2Field').hidden = !reg
      $('inviteField').hidden = !reg
      $('authTitle').textContent = reg ? '创建账号' : '欢迎回到小镇'
      $('authSub').textContent = reg
        ? '一个用户名一个身份，之后作品与像素币都归它'
        : '登录后，你的画、像素币和连续签到都跟着账号走，换台设备也在'
      $('authGo').textContent = reg ? '注册并登录' : '登录'
      $('authPw').setAttribute('autocomplete', reg ? 'new-password' : 'current-password')
      say('')
    }

    function save(token, username) {
      try {
        localStorage.setItem(TOKEN_KEY, token)
        localStorage.setItem(USER_KEY, username)
      } catch (e) {}
      // 登录后像素币账本从本地切到服务端
      if (window.dust) window.dust.refresh()
    }
    function clearSaved() {
      try {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
      } catch (e) {}
      // 退出后像素币账本切回本地记录
      if (window.dust) window.dust.refresh()
    }
    function readUser() {
      try {
        return localStorage.getItem(USER_KEY) || ''
      } catch (e) {
        return ''
      }
    }

    async function post(body) {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => ({}))
      return { ok: res.ok, status: res.status, data }
    }

    function showLoggedIn(username, note) {
      $('authForm').hidden = true
      $('authDone').hidden = false
      $('adName').textContent = username
      $('adSub').textContent =
        note ||
        ('账号创建于 ' + new Date().getFullYear() + '.' + String(new Date().getMonth() + 1).padStart(2, '0'))
      // 通知「我的」页刷新成登录态
      window.dispatchEvent(new CustomEvent('lw-auth-changed', { detail: { username } }))
    }

    async function submit() {
      if (busy) return
      const username = $('authName').value.trim()
      const pw = $('authPw').value
      if (!username) return say('请填写用户名', 'err')
      if (!pw) return say('请填写密码', 'err')
      if (isRegister && pw !== $('authPw2').value) return say('两次输入的密码不一致', 'err')

      busy = true
      $('authGo').disabled = true
      $('authGo').textContent = isRegister ? '注册中…' : '登录中…'
      try {
        const r = await post(
          isRegister
            ? { action: 'register', username, password: pw, invite: $('authInvite').value.trim() }
            : { action: 'login', username, password: pw }
        )
        if (!r.ok) {
          const msg = r.data.error || '操作失败，请稍后再试'
          if (/AUTH_SECRET/.test(msg)) {
            say('服务器还没配置登录密钥，账号功能暂不可用', 'err')
          } else {
            say(msg, 'err')
          }
          return
        }
        save(r.data.token, r.data.username || username)
        if (window.sfx) window.sfx('ok')
        const note =
          isRegister && r.data.inviteReward > 0
  ? ' 邀请奖励 ' + r.data.inviteReward + ' 像素币已到账，去发布第一幅作品吧'
            : ''
        showLoggedIn(r.data.username || username, note)
        if (nextPath) {
          setTimeout(() => {
            if (window.__lwRouter) window.__lwRouter.push(nextPath)
            else location.href = nextPath
          }, 250)
          return
        }
      } catch (e) {
        say('网络异常，请检查连接', 'err')
      } finally {
        busy = false
        $('authGo').disabled = false
        $('authGo').textContent = isRegister ? '注册并登录' : '登录'
      }
    }

    $('tabLogin').addEventListener('click', () => setMode(false))
    $('tabRegister').addEventListener('click', () => setMode(true))
    $('authGo').addEventListener('click', submit)
    $('authPw').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit()
    })
    $('authPw2').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit()
    })
    $('authInvite').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit()
    })
    // 邀请码统一大写、只留字母数字，和服务端口径一致
    $('authInvite').addEventListener('input', (e) => {
      e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7)
    })
    $('authMine').addEventListener('click', () => {
      location.href = '/mine'
    })
    $('authOut').addEventListener('click', () => {
      clearSaved()
      if (window.sfx) window.sfx('close')
      window.dispatchEvent(new CustomEvent('lw-auth-changed', { detail: { username: '' } }))
      $('authDone').hidden = true
      $('authForm').hidden = false
      $('authName').value = ''
      $('authPw').value = ''
      $('authPw2').value = ''
      setMode(false)
      say('已退出登录', 'ok')
    })

    // 进来先看是不是已登录
    const saved = readUser()
    if (saved) {
      // 向服务端确认凭证还有效
      fetch('/api/auth', { headers: { Authorization: 'Bearer ' + (localStorage.getItem(TOKEN_KEY) || '') } })
        .then((r) => r.json())
        .then((d) => {
          if (d && d.loggedIn) showLoggedIn(d.username || saved)
        })
        .catch(() => {})
    }
    // 从邀请链接来：/login?invite=CODE —— 自动切到注册页并填好码
    let prefillInvite = ''
    try {
      prefillInvite = new URLSearchParams(location.search).get('invite') || ''
    } catch (e) {}
    if (prefillInvite && !saved) {
      $('authInvite').value = prefillInvite.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7)
      setMode(true)
    } else {
      setMode(false)
    }
  },
}

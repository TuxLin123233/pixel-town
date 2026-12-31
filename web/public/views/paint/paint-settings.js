/**
 * 画板设置抽屉 —— 把「画板布局」「进阶功能」「深色模式」直接放到画板上。
 *
 * 以前这些开关只在 /settings 的设置页里，而且「画板布局」「进阶功能」还是默认收起的
 * 折叠分组 —— 画画的时候根本不会想到去翻，等于没有。
 *
 * 这里只负责改 localStorage 并调用画板给的 refresh()（= applyFeatureVisibility），
 * 不碰画布的绘制逻辑。开关的 key 与设置页完全一致：
 *   lw-lay-<key>   '1' / '0'   画板布局
 *   lw-feat-<key>  '1' / '0'   进阶功能
 *   lw-theme       'dark' / 'light'
 */

import { LAYOUTS, FEATURES } from '../settings/settings-constants.js'

export function initPaintSettings(refresh) {
  const btn = document.getElementById('paintSetBtn')
  const overlay = document.getElementById('paintSetOverlay')
  const closeBtn = document.getElementById('paintSetClose')
  const layBox = document.getElementById('psLay')
  const featBox = document.getElementById('psFeat')
  const darkSwitch = document.getElementById('paintDarkSwitch')
  if (!btn || !overlay) return

  const readFlag = (key, def) => {
    try {
      const v = localStorage.getItem(key)
      if (v === null) return def
      return def ? v !== '0' : v === '1'
    } catch (e) {
      return def
    }
  }
  const writeFlag = (key, on) => {
    try { localStorage.setItem(key, on ? '1' : '0') } catch (e) {}
  }

  /* ---------- 画板布局开关（默认都开） ---------- */
  if (layBox) {
    layBox.innerHTML = ''
    LAYOUTS.forEach((L) => {
      const row = document.createElement('label')
      row.className = 'ps-row'
      const body = document.createElement('span')
      body.className = 'ps-row-body'
      const b = document.createElement('b')
      b.textContent = L.label
      const i = document.createElement('i')
      i.textContent = L.desc || ''
      body.append(b, i)
      const sw = document.createElement('input')
      sw.type = 'checkbox'
      sw.className = 'switch'
      sw.setAttribute('role', 'switch')
      sw.checked = readFlag('lw-lay-' + L.key, true)
      sw.addEventListener('change', () => {
        writeFlag('lw-lay-' + L.key, sw.checked)
        if (typeof refresh === 'function') refresh()
        if (window.sfx) window.sfx('tick')
      })
      row.append(body, sw)
      layBox.appendChild(row)
    })
  }

  /* ---------- 进阶功能开关（默认都关） ---------- */
  if (featBox) {
    featBox.innerHTML = ''
    FEATURES.forEach((F) => {
      const row = document.createElement('label')
      row.className = 'ps-row'
      const body = document.createElement('span')
      body.className = 'ps-row-body'
      const b = document.createElement('b')
      b.textContent = F.label
      const i = document.createElement('i')
      i.textContent = F.desc || ''
      body.append(b, i)
      const sw = document.createElement('input')
      sw.type = 'checkbox'
      sw.className = 'switch'
      sw.setAttribute('role', 'switch')
      sw.checked = readFlag('lw-feat-' + F.key, false)
      sw.addEventListener('change', () => {
        writeFlag('lw-feat-' + F.key, sw.checked)
        if (typeof refresh === 'function') refresh()
        if (window.sfx) window.sfx('tick')
      })
      row.append(body, sw)
      featBox.appendChild(row)
    })
  }

  /* ---------- 深色模式 ---------- */
  const isDark = () => document.documentElement.getAttribute('data-mood') === 'dark'
  if (darkSwitch) {
    darkSwitch.checked = isDark()
    darkSwitch.addEventListener('change', () => {
      const dark = darkSwitch.checked
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
      document.documentElement.setAttribute('data-mood', dark ? 'dark' : 'light')
      try { localStorage.setItem('lw-theme', dark ? 'dark' : 'light') } catch (e) {}
      if (window.sfx) window.sfx('swish')
    })
  }

  /* ---------- 开合 ---------- */
  const open = () => {
    overlay.hidden = false
    if (window.sfx) window.sfx('open')
  }
  const close = () => {
    overlay.hidden = true
    if (window.sfx) window.sfx('close')
  }
  btn.addEventListener('click', open)
  if (closeBtn) closeBtn.addEventListener('click', close)
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) close()
  })
}

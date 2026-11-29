// GTMC 统一风格：和论坛（forum.gtmc.top）、登录页（auth.gtmc.top）、皮肤站同一套配色与手感。
// 只在默认主题上覆盖变量和少量样式，不改布局。
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './vars.css'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (typeof window === 'undefined') return
    // authlib-injector 拖拽规范：拖到 HMCL/PCL 等启动器上即可添加认证服务器；点击则复制地址
    document.addEventListener('dragstart', (e) => {
      const el = (e.target as HTMLElement).closest?.<HTMLElement>('#ygg-dnd-button')
      const url = el?.dataset.clipboardText
      if (!url || !e.dataTransfer) return
      e.dataTransfer.setData('text/plain', 'authlib-injector:yggdrasil-server:' + encodeURIComponent(url))
      e.dataTransfer.dropEffect = 'copy'
    })
    document.addEventListener('click', (e) => {
      const el = (e.target as HTMLElement).closest?.<HTMLElement>('#ygg-dnd-button')
      const url = el?.dataset.clipboardText
      if (!url) return
      navigator.clipboard?.writeText(url).then(() => {
        const old = el.textContent
        el.textContent = '已复制地址'
        setTimeout(() => (el.textContent = old), 1500)
      })
    })
  },
} satisfies Theme

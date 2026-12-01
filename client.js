/**
 * dsh-skin-print-glass — two token-level skins for the DeepSeek Harness Web GUI.
 *
 *   Paper & ink  · 米色纸张 / 专色橙 / 墨线 / 直角 / 实心硬阴影（印刷编辑风）
 *   Soft glass   · 中性灰底 / 半透明玻璃 / 青色强调 / 大圆角 / 软阴影
 *
 * Both skins are pure design-token overrides applied through `ctx.theme.overrideTokens`.
 * Nothing outside this file's own <style> tag and the `--dsw-*` token layer is touched:
 *
 *   - choosing 原生 removes the override layer and restores the shipped look exactly;
 *   - disabling or removing the bundle drops everything with no residue;
 *   - no host DOM is rewritten, so a host redesign degrades the effect instead of
 *     breaking the page.
 *
 * A few rules do target semantic hooks (ARIA roles, `data-*` attributes the host
 * itself declares). Those are documented in README.md; when a hook disappears the
 * rule simply stops matching.
 *
 * Preferences live in localStorage (per browser, per origin) because they are
 * cosmetic: no host round-trip, instant apply, no settings schema to migrate.
 */
window.__ModuleLoader__.load({
  id: 'dsh-skin-print-glass',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useSyncExternalStore } = React

    /** Override-layer identity. */
    const SOURCE = 'dsh-skin-print-glass'
    const STORAGE_KEY = 'dsh.skin.v1'
    const STYLE_ATTR = 'data-dsh-skin'

    /* ------------------------------------------------------------------ *
     * Copy
     * ------------------------------------------------------------------ */

    const DICT = {
      zh: {
        title: '界面皮肤',
        desc: '预设只覆盖设计令牌，选「原生」即完全还原。',
        accent: '强调色',
        accentAuto: '跟随预设',
        accentReset: '恢复预设',
        radius: '圆角',
        radiusSharp: '直角',
        radiusCompact: '紧凑',
        radiusStandard: '标准',
        radiusRound: '圆润',
        reset: '全部重置',
      },
      en: {
        title: 'Interface skins',
        desc: 'Skins only override design tokens. Choose Native to restore the shipped look.',
        accent: 'Accent',
        accentAuto: 'Preset default',
        accentReset: 'Use preset',
        radius: 'Corners',
        radiusSharp: 'Square',
        radiusCompact: 'Compact',
        radiusStandard: 'Default',
        radiusRound: 'Round',
        reset: 'Reset all',
      },
    }

    function detectLanguage() {
      const raw = (typeof navigator !== 'undefined' && navigator.language) || 'en'
      const base = raw.toLowerCase().split('-')[0]
      return Object.prototype.hasOwnProperty.call(DICT, base) ? base : 'en'
    }

    const LANG = detectLanguage()

    /** Translation with a hard fallback so a missing key never blanks the card. */
    function t(key) {
      return (DICT[LANG] && DICT[LANG][key]) || DICT.en[key] || key
    }

    /* ------------------------------------------------------------------ *
     * Token vocabulary
     * ------------------------------------------------------------------ */

    const A = '--dsw-alias-'
    const S = '--dsw-specific-'
    const MENU_FILL = '--dsw-menu-surface-fill'

    const PRESETS = [
      {
        id: 'native',
        name: { zh: '原生', en: 'Native' },
        accent: '',
        swatch: {
          light: ['#ffffff', '#f4f5f7', '#1b1b1c'],
          dark: ['#151517', '#292929', '#fafafa'],
        },
        tokens: {},
      },
      {
        /* 纸张 #F2EDE3 / 次级底 #E8E1D4 / 专色橙 #F0552B / 墨黑 #141210 / 灰 #6B655C
         * 直角、墨线描边、实心偏移阴影；禁模糊禁渐变。 */
        id: 'print',
        name: { zh: '纸与油墨', en: 'Paper & ink' },
        accent: '#f0552b',
        radius: 'sharp',
        skin: 'print',
        solidAccent: true,
        ink: { light: '#141210', dark: '#f2ede3' },
        paper: { light: '#f2ede3', dark: '#16130f' },
        swatch: {
          light: ['#f2ede3', '#e8e1d4', '#f0552b'],
          dark: ['#16130f', '#231e17', '#f0552b'],
        },
        tokens: {
          [A + 'bg-base']: { light: '#f2ede3', dark: '#16130f' },
          [A + 'bg-layer-1']: { light: '#f7f3eb', dark: '#1d1913' },
          [A + 'bg-layer-2']: { light: '#faf6ef', dark: '#231e17' },
          [A + 'bg-layer-3']: { light: '#fffdf8', dark: '#2a241b' },
          [A + 'bg-module-platform']: { light: '#e8e1d4', dark: '#231e17' },
          [S + 'sidebar-fill']: { light: '#ede6da', dark: '#12100c' },
          [S + 'bubble']: { light: '#f0552b', dark: '#f0552b' },
          [S + 'bubble-highlight']: { light: '#d8451f', dark: '#ff6a3d' },
          [S + 'input-major']: { light: '#faf6ee', dark: '#241f18' },
          [S + 'tip']: { light: '#e8e1d4', dark: '#231e17' },
          [MENU_FILL]: { light: '#f7f3eb', dark: '#1d1913' },
          [A + 'border-l1']: { light: '#14121014', dark: '#f2ede314' },
          [A + 'border-l2']: { light: '#1412102b', dark: '#f2ede326' },
          [A + 'border-l3']: { light: '#14121040', dark: '#f2ede33d' },
          [A + 'border-l4']: { light: '#14121059', dark: '#f2ede352' },
          [A + 'label-primary']: { light: '#141210', dark: '#f2ede3' },
          [A + 'label-secondary']: { light: '#6b655c', dark: '#b5aa98' },
          [A + 'label-tertiary']: { light: '#8a8478', dark: '#8c8272' },
          [A + 'label-caption']: { light: '#9c968a', dark: '#7f7667' },
          [A + 'menu-icon']: { light: '#141210', dark: '#f2ede3' },
          [A + 'interactive-bg-hover']: { light: '#1412100f', dark: '#f2ede312' },
          [A + 'interactive-bg-hover-solid']: { light: '#e8e1d4', dark: '#2a241b' },
          [A + 'state-business-tertiary']: { light: '#e8e1d4', dark: '#2a241b' },
          [S + 'sidebar-nav-item-active-accent']: { light: '#f0552b', dark: '#f0552b' },
          [A + 'button-contrast-fill']: { light: '#141210', dark: '#f2ede3' },
          [A + 'markdown-code-block']: { light: '#e8e1d4', dark: '#1d1913' },
          [A + 'markdown-code-block-banner']: { light: '#e0d8c8', dark: '#24201a' },
          [A + 'markdown-inline-code']: { light: '#eae3d5', dark: '#2a241c' },
          [A + 'markdown-placeholder']: { light: '#efe8dc', dark: '#1a1712' },
          [A + 'toast-bg']: { light: '#141210', dark: '#f2ede3' },
          [A + 'toast-label']: { light: '#f2ede3', dark: '#16130f' },
          [A + 'tooltip-bg']: { light: '#141210', dark: '#2b241c' },
          [A + 'scrollbar-bg-l1']: { light: '#d8cfbe', dark: '#3a322a' },
          [A + 'scrollbar-bg-l2']: { light: '#d2c8b6', dark: '#443b31' },
          [A + 'scrollbar-hover-l1']: { light: '#c4b9a2', dark: '#4e4438' },
          [A + 'scrollbar-hover-l2']: { light: '#bdb197', dark: '#584c3e' },
          '--dsw-shadow-lv1': { light: '2px 2px 0 #141210', dark: '2px 2px 0 #050403' },
          '--dsw-shadow-lv1-blur': { light: '3px 3px 0 #141210', dark: '3px 3px 0 #050403' },
          '--dsw-shadow-lv2': { light: '4px 4px 0 #141210', dark: '4px 4px 0 #050403' },
          '--dsw-shadow-lv3': { light: '7px 7px 0 #141210', dark: '7px 7px 0 #050403' },
          '--dsw-elevation-stroke-color': { light: '#141210', dark: '#f2ede366' },
        },
      },
      {
        id: 'softglass',
        name: { zh: '圆润透明', en: 'Soft glass' },
        accent: '#06b6d4',
        radius: 'round',
        skin: 'glass',
        swatch: {
          light: ['#eef2f5', '#ffffff8c', '#06b6d4'],
          dark: ['#1a222c', '#ffffff1a', '#22d3ee'],
        },
        tokens: {
          [A + 'bg-base']: { light: '#eef2f5', dark: '#1a222c' },
          [A + 'bg-layer-1']: { light: '#ffffff8c', dark: '#ffffff12' },
          [A + 'bg-layer-2']: { light: '#ffffff8c', dark: '#ffffff12' },
          [A + 'bg-layer-3']: { light: '#ffffffa6', dark: '#ffffff1a' },
          [A + 'bg-module-platform']: { light: '#ffffff66', dark: '#ffffff0d' },
          [S + 'sidebar-fill']: { light: '#ffffff4d', dark: '#ffffff08' },
          [S + 'bubble']: { light: '#ffffffb3', dark: '#ffffff1a' },
          [S + 'bubble-highlight']: { light: '#ffffffd9', dark: '#ffffff26' },
          [S + 'input-major']: { light: '#ffffff80', dark: '#ffffff14' },
          [S + 'tip']: { light: '#ffffff80', dark: '#ffffff12' },
          [MENU_FILL]: { light: '#ffffff8c', dark: '#1c2530cc' },
          [A + 'border-l1']: { light: '#ffffff66', dark: '#ffffff1f' },
          [A + 'border-l2']: { light: '#ffffff80', dark: '#ffffff2b' },
          [A + 'border-l3']: { light: '#0f172a14', dark: '#ffffff33' },
          [A + 'border-l4']: { light: '#0f172a1f', dark: '#ffffff3d' },
          [A + 'label-primary']: { light: '#232c38', dark: '#eef3f8' },
          [A + 'label-secondary']: { light: '#5d6875', dark: '#a9b6c4' },
          [A + 'label-tertiary']: { light: '#8a94a1', dark: '#7d8b99' },
          [A + 'label-caption']: { light: '#9aa4b0', dark: '#6d7b89' },
          [A + 'menu-icon']: { light: '#31404f', dark: '#dbe6f2' },
          [A + 'interactive-bg-hover']: { light: '#0f172a0a', dark: '#ffffff10' },
          [A + 'interactive-bg-hover-solid']: { light: '#ffffffcc', dark: '#ffffff1a' },
          [A + 'markdown-code-block']: { light: '#ffffff99', dark: '#ffffff0a' },
          [A + 'markdown-code-block-banner']: { light: '#ffffffb3', dark: '#ffffff12' },
          [A + 'markdown-inline-code']: { light: '#ffffffa6', dark: '#ffffff14' },
          [A + 'markdown-placeholder']: { light: '#ffffff99', dark: '#ffffff0d' },
          '--dsw-shadow-lv1': { light: '0 6px 18px -6px #0f172a26', dark: '0 6px 18px -6px #00000040' },
          '--dsw-shadow-lv1-blur': { light: '0 10px 26px -8px #0f172a26', dark: '0 10px 26px -8px #00000045' },
          '--dsw-shadow-lv2': { light: '0 16px 38px -12px #0f172a33', dark: '0 16px 38px -12px #00000055' },
          '--dsw-shadow-lv3': { light: '0 24px 60px -18px #0f172a40', dark: '0 24px 60px -18px #00000066' },
          '--dsw-elevation-stroke-color': { light: '#ffffff80', dark: '#ffffff26' },
        },
      },
    ]

    const PRESET_BY_ID = new Map(PRESETS.map((p) => [p.id, p]))

    /* ------------------------------------------------------------------ *
     * Corner radius scale
     * ------------------------------------------------------------------ */

    const RADIUS_SCALES = {
      sharp: { xs: '0', sm: '0', md: '0', lg: '0', xl: '0', panel: '0' },
      compact: { xs: '3px', sm: '6px', md: '9px', lg: '12px', xl: '14px', panel: '20px' },
      standard: { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '20px', panel: '28px' },
      round: { xs: '6px', sm: '11px', md: '17px', lg: '22px', xl: '28px', panel: '39px' },
    }

    const RADIUS_OPTIONS = ['sharp', 'compact', 'standard', 'round']

    /* ------------------------------------------------------------------ *
     * Accent derivation
     * ------------------------------------------------------------------ */

    function accentTokens(hex, solid) {
      const mix = (color, other, percent) => `color-mix(in srgb, ${color} ${percent}%, ${other})`
      const dark = mix(hex, 'white', 82)
      const tokens = {
        [A + 'state-business-primary']: { light: hex, dark },
        [A + 'button-primary-fill']: { light: hex, dark },
        [A + 'button-primary-hover']: { light: mix(hex, 'black', 88), dark: mix(hex, 'white', 90) },
        [A + 'button-info-fill']: { light: hex, dark },
        [A + 'button-info-hover']: { light: mix(hex, 'black', 88), dark: mix(hex, 'white', 90) },
        [A + 'link']: { light: mix(hex, 'black', 90), dark },
      }
      if (!solid) {
        tokens[A + 'state-business-tertiary'] = { light: mix(hex, 'transparent', 12), dark: mix(hex, 'transparent', 18) }
        tokens[S + 'sidebar-nav-item-active-accent'] = { light: mix(hex, 'transparent', 16), dark: mix(hex, 'transparent', 22) }
      }
      return tokens
    }

    /* ------------------------------------------------------------------ *
     * Preference state
     * ------------------------------------------------------------------ */

    const DEFAULT_STATE = Object.freeze({ preset: 'print', accent: '', radius: 'sharp' })
    const listeners = new Set()

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return { ...DEFAULT_STATE }
        const parsed = JSON.parse(raw)
        const next = { ...DEFAULT_STATE }
        if (typeof parsed.preset === 'string' && PRESET_BY_ID.has(parsed.preset)) next.preset = parsed.preset
        if (typeof parsed.accent === 'string' && /^#[0-9a-f]{6}$/i.test(parsed.accent)) next.accent = parsed.accent
        if (RADIUS_OPTIONS.includes(parsed.radius)) next.radius = parsed.radius
        return next
      } catch {
        return { ...DEFAULT_STATE }
      }
    }

    let state = loadState()

    function persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      } catch {
        /* private mode: the session still works, it just will not survive a reload */
      }
    }

    function setState(patch) {
      const next = { ...state, ...patch }
      if (next.preset === state.preset && next.accent === state.accent && next.radius === state.radius) return
      state = next
      persist()
      for (const listener of [...listeners]) listener()
    }

    function subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    }

    function getState() {
      return state
    }

    /* ------------------------------------------------------------------ *
     * Token composition
     * ------------------------------------------------------------------ */

    function presetOf(id) {
      return PRESET_BY_ID.get(id) || PRESETS[0]
    }

    function accentOf(snapshot) {
      return snapshot.accent || presetOf(snapshot.preset).accent || ''
    }

    function buildTokens(snapshot) {
      const preset = presetOf(snapshot.preset)
      const out = { ...preset.tokens }

      out['--dshskin-ink'] = preset.ink || { light: '#141210', dark: '#f2ede3' }
      out['--dshskin-paper'] = preset.paper || { light: '#ffffff', dark: '#151517' }

      const scale = RADIUS_SCALES[snapshot.radius] || RADIUS_SCALES.standard
      for (const [name, value] of Object.entries(scale)) {
        out[`--dsw-radius-${name}`] = { light: value, dark: value }
      }

      const accent = accentOf(snapshot)
      out['--dshskin-accent'] = { light: accent || '#f0552b', dark: accent || '#f0552b' }
      if (accent) Object.assign(out, accentTokens(accent, preset.solidAccent === true))

      return out
    }

    /* ------------------------------------------------------------------ *
     * Skin stylesheets
     * ------------------------------------------------------------------ */

    const PRINT_CSS = `
/* ① 字重：文本描边加粗，不依赖组件选择器 */
body{-webkit-text-stroke:.26px currentColor}
/* ② 新会话：橙底墨字，黑色硬阴影 */
:is(button,a)[class*="_newSession"]{
  background:var(--dshskin-accent)!important;
  color:var(--dshskin-ink)!important;
  --dsw-alias-label-primary:var(--dshskin-ink);
  border:1.5px solid var(--dshskin-ink)!important;
  border-radius:0!important;
  box-shadow:3px 3px 0 var(--dshskin-ink)!important;
}
:is(button,a)[class*="_newSession"] svg{background:0 0!important;box-shadow:none!important;color:var(--dshskin-ink)!important}
/* ③ 侧栏导航与工作区行的图标 → 橙方块 + 墨硬阴影 */
[class*="_panelList"] svg,[class*="_regionArea"] svg{
  background:var(--dshskin-accent);
  border-radius:0!important;
  box-shadow:3px 2px 0 var(--dshskin-ink);
  color:var(--dshskin-ink);
}
[class*="_panelList"] [class*="_iconButton"] svg,
[class*="_regionArea"] [class*="_iconButton"] svg,
[class*="_brandMark"] svg{background:0 0;box-shadow:none;color:inherit}
/* ④ 浮层硬阴影，只用语义角色做钩子 */
[role="dialog"]{box-shadow:7px 7px 0 var(--dshskin-ink)!important}
[role="menu"],[role="listbox"],[data-menu-material]{box-shadow:5px 5px 0 var(--dshskin-ink)!important}
[role="tooltip"],[data-context-menu]{box-shadow:3px 3px 0 var(--dshskin-ink)!important}
/* ⑤ 用户气泡与输入框 */
[data-message-bubble]{
  border:1.5px solid var(--dshskin-ink)!important;
  border-radius:0!important;
  box-shadow:3px 3px 0 var(--dshskin-ink)!important;
}
[data-composer-card]{
  border:1.5px solid var(--dshskin-ink)!important;
  border-radius:0!important;
  box-shadow:4px 4px 0 var(--dshskin-ink)!important;
}
/* ⑥ 设置面板：只给最外层卡片投影 + 米色底，内层元素一律不碰 */
[data-plugin-entry]{margin:0 6px 9px 0}
[data-shortcut-modal="settings"] [data-plugin-entry],
[data-shortcut-modal="settings"] [class$="_card"]{
  background:var(--dsw-alias-bg-layer-1)!important;
  box-shadow:3px 3px 0 var(--dshskin-ink)!important;
}
/* ⑦ 橙只给选中 / 展开 */
[data-shortcut-modal="settings"] :is(
  [aria-pressed="true"],[aria-selected="true"],[data-active="true"],[data-open="true"]
){
  background:var(--dshskin-accent)!important;
  --dsw-alias-label-secondary:color-mix(in srgb,var(--dshskin-ink) 78%,transparent);
  --dsw-alias-label-tertiary:color-mix(in srgb,var(--dshskin-ink) 60%,transparent);
  --dsw-alias-label-caption:color-mix(in srgb,var(--dshskin-ink) 52%,transparent);
}
/* ⑧ 全站直角：组件里写死 px 的圆角也压平 */
[class*="_card"],[class*="_bubble"],[class*="_composer"],[class*="_dialog"],
[data-plugin-entry],[role="dialog"],[role="menu"],[role="listbox"],[role="tooltip"]{border-radius:0!important}
/* ⑨ 皮肤卡片自己 */
.dshskin_tile{border:1.5px solid var(--dshskin-ink);box-shadow:3px 3px 0 var(--dshskin-ink)}
.dshskin_tile[aria-pressed="true"]{box-shadow:4px 4px 0 var(--dshskin-ink);background:var(--dsw-alias-bg-layer-1)}
.dshskin_segBtn[aria-pressed="true"]{box-shadow:2px 2px 0 var(--dshskin-ink)}
.dshskin_colorWrap{border:1.5px solid var(--dshskin-ink)}
.dshskin_reset{border:1.5px solid var(--dshskin-ink)}
.dshskin_reset:hover{box-shadow:2px 2px 0 var(--dshskin-ink);background:0 0}
`

    const GLASS_CSS = `
/* 中性灰底 + 两个色斑：平滑渐变模糊后没有变化，色斑才显出玻璃 */
body{
  background:
    radial-gradient(52% 40% at 16% 6%, #bfe9f666 0%, #00000000 70%),
    radial-gradient(120% 80% at 50% -10%, #f6f9fb 0%, #00000000 62%),
    linear-gradient(158deg, #eef2f5 0%, #dde3e9 48%, #c6cdd4 100%)!important;
  background-attachment:fixed!important;
}
body[data-ds-dark-theme]{
  background:
    radial-gradient(52% 40% at 16% 6%, #123a4a66 0%, #00000000 70%),
    radial-gradient(120% 80% at 50% -10%, #2b3542 0%, #00000000 62%),
    linear-gradient(158deg, #202832 0%, #151b23 55%, #0d1117 100%)!important;
  background-attachment:fixed!important;
}
/* 一整块玻璃：材质只挂在窗口这一层 */
[class$="_frame"]{
  background:rgba(255,255,255,.06)!important;
  -webkit-backdrop-filter:blur(22px) saturate(150%)!important;
  backdrop-filter:blur(22px) saturate(150%)!important;
}
body[data-ds-dark-theme] [class$="_frame"]{background:rgba(14,19,26,.14)!important}
/* 玻璃边缘高光，不占布局 */
[class$="_frame"]::after{
  content:"";position:fixed;inset:0;pointer-events:none;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.45),inset 0 1px 0 rgba(255,255,255,.7);
}
/* 浮起来的表面要更实，否则压在内容上读不清 */
[role="dialog"],[data-menu-material]{
  background:rgba(255,255,255,.72)!important;
  -webkit-backdrop-filter:blur(30px) saturate(160%)!important;
  backdrop-filter:blur(30px) saturate(160%)!important;
}
body[data-ds-dark-theme] [role="dialog"],
body[data-ds-dark-theme] [data-menu-material]{background:rgba(16,22,30,.78)!important}
/* 选中态：黑胶囊 + 青色辉光 */
[data-shortcut-modal="settings"] :is([aria-pressed="true"],[data-active="true"],[data-open="true"]){
  background:#0c0f14!important;
  color:#f2f6fa!important;
  --dsw-alias-label-primary:#f2f6fa;
  --dsw-alias-label-secondary:#b9c4d0;
  --dsw-alias-label-tertiary:#8b98a6;
  border-radius:999px!important;
  box-shadow:0 0 24px color-mix(in srgb,#22d3ee 60%,transparent)!important;
}
`

    const SKIN_CSS = { print: PRINT_CSS, glass: GLASS_CSS }

    /* ------------------------------------------------------------------ *
     * Card styles
     * ------------------------------------------------------------------ */

    const CARD_CSS = `
.dshskin_group{display:flex;flex-direction:column;gap:10px;padding:16px 0;border-bottom:.5px solid var(--dsw-alias-border-l2)}
.dshskin_head{display:flex;flex-direction:column;gap:2px}
.dshskin_title{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:400;line-height:22px}
.dshskin_desc{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.dshskin_row{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch}
.dshskin_tile{box-sizing:border-box;display:flex;flex-direction:column;gap:8px;flex:0 0 calc(33.333% - 6px);min-width:108px;padding:8px;font:inherit;color:var(--dsw-alias-label-primary);text-align:left;cursor:pointer;background:0 0;border:.5px solid var(--dsw-alias-border-l4);border-radius:var(--dsw-radius-lg)}
.dshskin_tile:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dshskin_tile[aria-pressed="true"]{background:var(--dsw-alias-bg-module-platform);border-color:var(--dsw-alias-state-business-primary)}
.dshskin_swatch{display:flex;height:34px;overflow:hidden;border:.5px solid var(--dsw-alias-border-l1);border-radius:calc(var(--dsw-radius-md) - 4px)}
.dshskin_swatch i{display:block;flex:1}
.dshskin_swDark{display:none}
body[data-ds-dark-theme] .dshskin_swLight{display:none}
body[data-ds-dark-theme] .dshskin_swDark{display:block}
.dshskin_name{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary)}
.dshskin_tile[aria-pressed="true"] .dshskin_name{color:var(--dsw-alias-label-primary)}
.dshskin_ctrlRow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.dshskin_label{min-width:56px;font-size:13px;color:var(--dsw-alias-label-secondary)}
.dshskin_colorWrap{position:relative;display:inline-flex;width:32px;height:32px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);overflow:hidden;background:var(--dsw-alias-bg-module-platform)}
.dshskin_color{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);padding:0;border:0;background:0 0;cursor:pointer}
.dshskin_seg{display:inline-flex;gap:2px;padding:2px;background:var(--dsw-alias-bg-module-platform);border-radius:var(--dsw-radius-sm)}
.dshskin_segBtn{padding:5px 10px;font:inherit;font-size:12px;line-height:16px;color:var(--dsw-alias-label-secondary);background:0 0;border:0;border-radius:calc(var(--dsw-radius-sm) - 2px);cursor:pointer}
.dshskin_segBtn:hover{color:var(--dsw-alias-label-primary)}
.dshskin_segBtn[aria-pressed="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);box-shadow:var(--dsw-shadow-lv1)}
.dshskin_mini{font:inherit;font-size:12px;line-height:16px;color:var(--dsw-alias-label-tertiary);background:0 0;border:0;padding:4px 0;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.dshskin_mini:hover{color:var(--dsw-alias-label-primary)}
.dshskin_reset{font:inherit;font-size:12px;line-height:16px;color:var(--dsw-alias-label-secondary);background:0 0;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);padding:6px 12px;cursor:pointer}
.dshskin_reset:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
`

    /* ------------------------------------------------------------------ *
     * Components
     * ------------------------------------------------------------------ */

    function Swatch({ preset }) {
      const stripe = (mode, index) =>
        h('i', {
          key: `${mode}-${index}`,
          className: mode === 'light' ? 'dshskin_swLight' : 'dshskin_swDark',
          style: { background: preset.swatch[mode][index] },
        })
      return h('span', { className: 'dshskin_swatch' }, [
        stripe('light', 0),
        stripe('light', 1),
        stripe('light', 2),
        stripe('dark', 0),
        stripe('dark', 1),
        stripe('dark', 2),
      ])
    }

    function PresetTile({ preset, selected }) {
      return h(
        'button',
        {
          type: 'button',
          className: 'dshskin_tile',
          'aria-pressed': selected ? 'true' : 'false',
          onClick: () => setState({ preset: preset.id, accent: '', radius: preset.radius || 'standard' }),
        },
        [
          h(Swatch, { key: 's', preset }),
          h('span', { key: 'n', className: 'dshskin_name' }, preset.name[LANG] || preset.name.en),
        ],
      )
    }

    function SkinCard() {
      const snapshot = useSyncExternalStore(subscribe, getState, getState)
      const accent = accentOf(snapshot)
      const hasOwnAccent = snapshot.accent !== ''

      return h('div', { className: 'dshskin_group' }, [
        h('div', { key: 'head', className: 'dshskin_head' }, [
          h('div', { key: 't', className: 'dshskin_title' }, t('title')),
          h('div', { key: 'd', className: 'dshskin_desc' }, t('desc')),
        ]),
        h(
          'div',
          { key: 'presets', className: 'dshskin_row' },
          PRESETS.map((item) => h(PresetTile, { key: item.id, preset: item, selected: item.id === snapshot.preset })),
        ),
        h('div', { key: 'accent', className: 'dshskin_ctrlRow' }, [
          h('span', { key: 'l', className: 'dshskin_label' }, t('accent')),
          h(
            'span',
            { key: 'w', className: 'dshskin_colorWrap' },
            h('input', {
              type: 'color',
              className: 'dshskin_color',
              value: accent || '#4176e6',
              'aria-label': t('accent'),
              onChange: (event) => setState({ accent: event.target.value }),
            }),
          ),
          hasOwnAccent
            ? h('button', { key: 'r', type: 'button', className: 'dshskin_mini', onClick: () => setState({ accent: '' }) }, t('accentReset'))
            : h('span', { key: 'a', className: 'dshskin_mini', style: { textDecoration: 'none', cursor: 'default' } }, t('accentAuto')),
        ]),
        h('div', { key: 'radius', className: 'dshskin_ctrlRow' }, [
          h('span', { key: 'l', className: 'dshskin_label' }, t('radius')),
          h(
            'span',
            { key: 's', className: 'dshskin_seg', role: 'group', 'aria-label': t('radius') },
            RADIUS_OPTIONS.map((option) =>
              h(
                'button',
                {
                  key: option,
                  type: 'button',
                  className: 'dshskin_segBtn',
                  'aria-pressed': snapshot.radius === option ? 'true' : 'false',
                  onClick: () => setState({ radius: option }),
                },
                t(`radius${option[0].toUpperCase()}${option.slice(1)}`),
              ),
            ),
          ),
        ]),
        h('div', { key: 'foot', className: 'dshskin_foot' }, [
          h('button', { key: 'r', type: 'button', className: 'dshskin_reset', onClick: () => setState({ ...DEFAULT_STATE }) }, t('reset')),
        ]),
      ])
    }

    /* ------------------------------------------------------------------ *
     * Plugin
     * ------------------------------------------------------------------ */

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        /* One owned <style> plus the token layer, driven by the same state. */
        ctx.effect(() => {
          const tag = document.createElement('style')
          tag.setAttribute(STYLE_ATTR, '')
          document.head.appendChild(tag)

          let disposeLayer = () => {}
          const sync = () => {
            const preset = presetOf(state.preset)
            const skinCss = SKIN_CSS[preset.skin] || ''
            tag.textContent = skinCss ? `${CARD_CSS}\n${skinCss}` : CARD_CSS
            disposeLayer()
            disposeLayer = ctx.theme.overrideTokens(SOURCE, buildTokens(state))
          }

          sync()
          const off = subscribe(sync)
          return () => {
            off()
            disposeLayer()
            tag.remove()
          }
        }, 'dsh-skin: styles and token layer')

        ctx.slots.inject('settings.general.item', () =>
          ctx.slots.register(
            {
              name: 'settings.general.item',
              id: 'dsh-skin',
              order: 12,
            },
            SkinCard,
          ),
        )
      },
    }
  },
})

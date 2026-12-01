# dsh-skin-print-glass

两套给 **DeepSeek Harness Web GUI** 的设计令牌级皮肤。

| 皮肤 | 气质 |
|---|---|
| **纸与油墨** `print` | 米色胶版纸、一版专色橙、墨线描边、直角、`7px 7px 0` 实心硬阴影。印刷编辑风。 |
| **圆润透明** `softglass` | 中性灰底、半透明玻璃面板、青色强调、大圆角、软阴影。玻璃 HUD 风。 |

两套都只覆盖 `--dsw-*` 设计令牌（外加各自一小段 skin CSS），所以：

- 选「原生」→ 完全回到出厂外观，无残留；
- 禁用或删除插件 → 覆盖层整体撤掉；
- 宿主改版 → 最多是效果变淡，不会把页面搞坏。

---

## 安装

需要 DeepSeek Harness 的插件系统（Desktop 或 profile 启动的 Web 版都可以）。

```text
plugin_manager → action: install_bundle → target: <本仓库的绝对路径>
```

装完刷新页面，打开 **设置 → 通用 → 界面皮肤**。

手动安装（不使用 `plugin_manager` 时）：把本目录放到 profile 的 `node_modules` 下，并在 profile 的 `package.json` 的 `dsh.profile.bundles` 里加上 `dsh-skin-print-glass`。不推荐手改，容易漏 `cordis.patch.yml`。

## 用法

- **预设**：原生 / 纸与油墨 / 圆润透明
- **强调色**：选色器；留空则跟随预设（纸与油墨 = `#F0552B`，圆润透明 = `#06B6D4`）
- **圆角**：直角 / 紧凑 / 标准 / 圆润（切换预设会带上该预设的建议值）
- 偏好存在 `localStorage['dsh.skin.v1']`，按浏览器/按 origin，不占宿主设置

## 实现

```
token 覆盖   ctx.theme.overrideTokens('dsh-skin-print-glass', { '--dsw-alias-bg-base': { light, dark }, ... })
```

宿主布局层把这些令牌写成 `body` 的内联样式，所以覆盖优先级稳定；切回「原生」时逐条 `removeProperty`，不留痕。

少量皮肤规则需要"结构钩子"，只用了宿主自己声明的语义标记，不用哈希类名：

| 钩子 | 来源 | 用途 |
|---|---|---|
| `[data-shortcut-modal="settings"]` | 设置弹窗根节点 | 限定皮肤只作用于设置面板 |
| `[data-plugin-entry]` | 插件卡片 `<li>` | 卡片投影 |
| `[data-message-bubble]` | 用户气泡 | 气泡描边与硬阴影 |
| `[data-composer-card]` | 输入框卡片 | 输入框描边与硬阴影 |
| `[role="dialog" \| "menu" \| "tooltip"]` | ARIA 角色 | 浮层硬阴影 |
| `[class$="_card"]` | CSS 模块局部名 | 只命中"以 `_card` 结尾"的外层卡片（避开 `_cardContent`） |
| `[class*="_sidebarCol"]`、`[class*="_panelList"]` | 布局/侧栏模块局部名 | 玻璃层、侧栏图标方块 |

模块局部名跨构建稳定（哈希前缀会变），但仍是**启发式**：匹配不上时规则静默失效，不会报错。

## 已知边界

- **不会模糊窗口之外的桌面**。想真透明（透出桌面）需要在 Electron 主进程把窗口创建成 `transparent: true`，属于改宿主二进制，本仓库**不包含**。
- `[class$="_card"]`、`[class*="_sidebarCol"]` 这类选择器依赖宿主的 CSS 模块命名，宿主大改版后可能失效（效果变淡，不会崩）。
- 纸与油墨的「假粗体」用 `-webkit-text-stroke` 模拟，不是真字重。

## 开发

```bash
node test/smoke.cjs
```

它会用桩环境加载 `client.js`，校验每套预设产出的令牌都是合法的 `{ light, dark }` 字符串对，并确认两套 skin CSS 只在对应预设下注入。

## 许可

MIT

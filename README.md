# dsh-permissions

中文 | [English](./README.en.md)

[![Awesome DSH Plugin](https://beancookie.github.io/awesome-dsh-plugin/badge.svg)](https://beancookie.github.io/awesome-dsh-plugin)
[![Awesome DSH Plugin](https://awesome-dsh-plugin.com/badge.svg)](https://awesome-dsh-plugin.com)

面向 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（dsh）的 **Claude Code 风格权限规则引擎**。双面 Cordis 插件：宿主侧在 `tools/pre-execute` 瀑布上做拦截判定，浏览器侧提供 **设置 → 权限** 可视化编辑器。

## 亮点

- **四级规则、严格优先级**：`hard` > `deny` > `ask` > `allow`。
- **`hard` 高于全访问**：即使会话处于全访问档（审批策略 `never`），hard 规则依然拦截、不可豁免；`ask` 规则跟随会话策略，全访问下自动放行。
- **作用域**：`global` 规则全局生效；按 `workspace` 的规则叠加合并（冲突时 deny 永远胜出）。
- **通配符匹配**（文件类工具 `read`/`write`/`edit`/`glob`/`grep`/`read_image`）：
  - `write(*.pem)` —— 路径以 `.pem` 结尾
  - `write(*secret*)` —— 路径包含 `secret`
  - `write(.ssh)` —— 路径任意位置出现 `.ssh` 片段（大小写不敏感，`\`/`/` 统一归一化）
  - `write(C:\users\*)` —— 绝对路径前缀
  - 裸 `write` —— 该工具全部调用
- **持久化**：规则存于自管 JSON（`<harness home>/dsh-permissions-state.json`），**原子写入**（tmp → 备份 → rename）+ `.bak` 上一版备份，跨重启保留；状态文件若损坏，启动时**自动回退 `.bak`** 而不是静默重置为默认规则。
- **模型透明**：生效规则注入系统提示（`[active-permission-rules]` 段）；停用的规则不会出现在摘要里。
- **可视化编辑器**：草稿式（staged）编辑——所有修改点「保存并应用」后才生效，附一键预设（保护敏感目录 / 密钥文件 / 拦截危险命令）。
- **逐条控制**：单条规则可**停用/启用**（保留而不删除，停用用 `!` 前缀存储）、**上下移**调整顺序（同组内顺序决定首次命中）。
- **可观测**：决策日志（跨重启保留、可导出 CSV）、命中计数、规则试算器、合并生效视图，以及会话输入区的徽章实时流。
- **一键直达**：徽章浮层里的「⚙ 打开配置」直接跳到权限配置页（独立主面板，带返回对话）；浮层底部还有**引擎快捷开关**。
- **浮层自适应**：徽章浮层按可用空间自动向上或向下展开并限高，内容多时在浮层内滚动，不会跑出视口。0.3.x 起优先走官方 `useDocumentPortal` 挂到 `document.body`，不受祖先裁剪/层叠影响；老版本自动退回原地定位。
- **审批本地化**：审批弹窗文案随界面语言（利用 `displayReason` 通道）。
- **卫生检查**：设置页会提示已不存在的 workspace 所遗留的规则，并可一键清理。
- **服务按需解析**：`workspaceRegistry` / `approval` / `systemPrompt` 在**首次使用时**解析（只缓存成功结果），不再受插件激活时序影响。

## 界面截图

| 顶部：作用域与规则构建器 | 规则面板 / 试算器 / 决策日志 | 草稿式保存 |
|---|---|---|
| ![顶部概览](./assets/01-permissions-overview.png) | ![规则面板](./assets/02-permissions-rules.png) | ![草稿态](./assets/03-permissions-draft.png) |

## 规则语法

| 规则 | 含义 |
|---|---|
| `pwsh` | 该工具的全部调用 |
| `pwsh(npm run)` | 首参以 `npm run` 开头 |
| `write(*.pem)` | 文件路径以 `.pem` 结尾 |
| `write(*secret*)` | 文件路径包含 `secret` |
| `write(.ssh)` | 路径任意位置出现 `.ssh` 片段 |
| `pwsh(*)` | 全部调用（显式写法） |

非文件工具按首参原文做前缀匹配；`grep` 额外匹配其 `path` 参数。

## 安装

**方式 A —— 官方安装器（推荐）：**

```bash
dsh plugin add dsh-permissions
```

**方式 B —— 手工补丁行：** 把本仓库 [`cordis.patch.yml`](./cordis.patch.yml) 中的 `insert` 列表追加到你的 profile 补丁（`~/.dsh/cordis.patch.yml` 或 `~/.dsh/profiles/<profile>/cordis.patch.yml`），并确保包已安装到 profile 可解析的位置（`~/.dsh/node_modules/dsh-permissions`）：

```yaml
- insert:
    - id: permissions
      name: dsh-permissions
```

然后重启应用。**设置 → 权限** 页自动出现；引擎自带安全默认值（16 条 hard 规则保护 `.ssh` / `.aws` / `.gnupg` / `AppData` / `*.pem` / `*.key` / `*.env` / `*.htpasswd`，以及 `deny: pwsh(rm -rf *)`）。

## 权限设置页

- 引擎开关、三张一键预设卡、点选式规则构建器（动作 × 工具 × 匹配方式 × 参数 → 实时预览）、四个彩色规则面板。
- 所有修改先进入**草稿**：点「保存并应用」前不影响 AI 行为；「放弃修改」恢复上次保存状态。

## 安全说明

- 引擎只会**收窄**会话现有的沙箱/审批姿态：`allow` 只跳过本插件的询问，绝不绕过 DSH 沙箱或 `tools.guard` 守卫。
- 拦截以工具错误呈现给模型（`Error: 权限规则拒绝…`；hard 为 `硬规则拒绝（高于 full access，不可豁免）…`），模型可见完整规则原文，可据此改道。
- 设置页路由（`GET/POST /api/dperm/rules`）是命名空间所有者自建的端点——DSH api-proxy 的 settings 白名单刻意不暴露第三方命名空间。
- 自建路由自带认证校验：新版走 `connection.admit()`（0.3.x 移除 `isAuthenticated` 后的现行契约），旧版回退 `isAuthenticated`；两者都不可用时放行，交由平台层认证墙兜底（0.3.0 起平台对所有路由统一返回 401）。校验异常一律 fail-open，绝不把设置页锁死。

## 兼容性

实测通过（宿主 API 零改动或已适配）：

| DSH | 结果 |
|---|---|
| 0.1.0-rc.7 → 0.1.6-alpha.2 | ✅ |
| 0.1.7-alpha.1 | ✅ 适配 settings 重构（改自管 JSON） |
| 0.2.0-rc.1 / 0.2.1-alpha.1 / 0.2.2-rc.1 / 0.2.2-rc.2 | ✅ |
| **0.3.0-rc.1** | ✅ 适配 `connection.isAuthenticated` → `connection.admit` |

`npm test` 含一套**契约测试**：升级 DSH 后本地跑一次，会扫描已安装的 dsh 包并核对插件用到的每个 API 是否仍在（缺哪个会直接报出来）。

## 开发与发布

见 [PUBLISH.md](./PUBLISH.md)：发布清单与本插件踩过的坑（客户端包 `exports` 必须含 `./package.json`；bundle 模块 id 必须等于包名；`useSyncExternalStore` 不能传未绑定方法引用等）。

## License

MIT

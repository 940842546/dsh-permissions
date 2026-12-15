// dsh-permissions —— 权限规则引擎设置页（浏览器 bundle，中英双语）
// 语言跟随 DSH 的 locale 服务：register('dsh-permissions', {zh,en}) + bind().t()。
window.__ModuleLoader__.load({
  id: 'dsh-permissions',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
    const React = require('react')
    const { useSyncExternalStore } = React

    const CSS = `
/* ---------- 版面 ---------- */
.dp-page{display:flex;flex-direction:column;gap:12px;padding:0 0 24px;font-size:13px;color:var(--dsw-alias-label-primary)}
.dp-shell{height:100%;display:flex;flex-direction:column;overflow:hidden;background:var(--dsw-alias-bg-base)}
.dp-shellbar{flex:none;display:flex;align-items:center;gap:10px;padding:14px 24px;border-bottom:.5px solid var(--dsw-alias-border-l2)}
.dp-shelltitle{font-size:16px;font-weight:500;line-height:24px}
.dp-shellback{width:28px;height:28px;flex:none;border-radius:var(--dsw-radius-md,8px);border:.5px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);font-size:14px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;font-family:inherit;transition:background .12s,color .12s}
.dp-shellback:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dp-shellbody{flex:1;min-height:0;overflow:auto;padding:22px 24px 44px;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:26px;align-content:start;width:100%;max-width:1180px;margin:0 auto;box-sizing:border-box}
.dp-col{display:flex;flex-direction:column;gap:14px;min-width:0}
.dp-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dp-lede{margin:0;font-size:13px;line-height:1.65;color:var(--dsw-alias-label-secondary);max-width:640px}

/* ---------- 标题与文字 ---------- */
.dp-header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.dp-title{margin:0;font-size:18px;font-weight:600}
.dp-subtitle{margin:4px 0 0;font-size:13px;color:var(--dsw-alias-label-secondary);max-width:640px;line-height:1.6}
.dp-hint{font-size:12px;color:var(--dsw-alias-label-secondary)}
.dp-back{align-self:flex-start;border:.5px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);border-radius:999px;padding:3px 12px;font-size:12px;font-family:inherit;cursor:pointer;margin-bottom:8px;transition:background .12s,color .12s}
.dp-back:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}

/* ---------- 分组容器（官方设置页的 section 块，不是浮动卡片） ---------- */
.dp-card{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1);padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.dp-card-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dp-card-title{margin:0;font-size:13px;font-weight:600;flex:0 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dp-card-head .dp-hint{flex:1 1 auto;min-width:0;text-align:right}

/* ---------- 开关 ---------- */
.dp-switch{position:relative;width:36px;height:20px;border-radius:10px;border:none;background:var(--dsw-alias-border-l2);cursor:pointer;transition:background .15s;flex:none;padding:0}
.dp-switch::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-bg-base);transition:transform .15s,background .15s}
.dp-switch.dp-on{background:var(--dsw-alias-brand-primary)}
.dp-switch.dp-on::after{transform:translateX(16px);background:var(--dsw-alias-bg-base)}

/* ---------- 预设卡 ---------- */
.dp-quickgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
.dp-quick{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:var(--dsw-radius-md,10px);border:.5px solid var(--dsw-alias-border-l2);background:transparent;text-align:left;cursor:pointer;font-size:inherit;color:inherit;font-family:inherit;transition:background .12s,border-color .12s}
.dp-quick:hover{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l2)}
.dp-quick-emoji{font-size:16px;line-height:1.4}
.dp-quick-title{font-weight:600;font-size:13px}
.dp-quick-desc{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:2px;line-height:1.5}

/* ---------- 输入 ---------- */
.dp-input{border:.5px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);border-radius:var(--dsw-radius-md,8px);padding:6px 10px;font-size:13px;font-family:inherit;outline:none}
.dp-select{border:.5px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);border-radius:var(--dsw-radius-md,8px);padding:6px 8px;font-size:13px;font-family:inherit;outline:none}
.dp-scope-select{min-width:220px;flex:1 1 220px;max-width:340px;font-weight:500}
.dp-input:focus,.dp-select:focus{border-color:var(--dsw-alias-brand-primary)}
.dp-chip{display:inline-flex;align-items:center;gap:6px;padding:2px 9px;border-radius:var(--dsw-radius-md,6px);font-family:ui-monospace,Menlo,monospace;font-size:11px;border:.5px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary)}

/* ---------- 分段控件 ---------- */
.dp-action-seg,.dp-mode-seg,.dp-scope-seg{display:inline-flex;gap:2px;background:var(--dsw-alias-bg-base);border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,8px);padding:3px;flex-wrap:wrap}
.dp-action-btn,.dp-mode-btn,.dp-scope-btn{border:none;background:transparent;color:var(--dsw-alias-label-secondary);border-radius:6px;cursor:pointer;font-family:inherit;transition:background .12s,color .12s}
.dp-action-btn{font-size:12px;padding:5px 10px}
.dp-mode-btn{font-size:12px;padding:5px 11px}
.dp-scope-btn{font-size:13px;font-weight:500;padding:6px 14px}
.dp-action-btn:hover,.dp-mode-btn:hover,.dp-scope-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.dp-mode-btn.dp-on,.dp-scope-btn.dp-on{background:var(--dsw-alias-appearance-selected-fill,var(--dsw-alias-bg-layer-3));color:var(--dsw-alias-label-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-appearance-selected-border,var(--dsw-alias-border-l2))}
.dp-action-btn.dp-a-allow.dp-on,.dp-action-btn.dp-a-ask.dp-on,.dp-action-btn.dp-a-deny.dp-on,.dp-action-btn.dp-a-hard.dp-on{color:#fff}
.dp-action-btn.dp-a-hard.dp-on{background:#7c2d3f}
.dp-action-btn.dp-a-deny.dp-on{background:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 55%,#000)}
.dp-action-btn.dp-a-ask.dp-on{background:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 55%,#000)}
.dp-action-btn.dp-a-allow.dp-on{background:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,#000)}

/* ---------- 按钮 ---------- */
.dp-btn{border:1px solid transparent;border-radius:var(--dsw-radius-md,8px);padding:6px 14px;font-size:13px;font-family:inherit;cursor:pointer;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);transition:opacity .15s}
.dp-btn:hover{opacity:.9}
.dp-btn:disabled{opacity:.45;cursor:default}
.dp-btn:disabled:hover{opacity:.45}
.dp-btn-ghost{background:transparent;border:.5px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
.dp-btn-ghost:hover{background:var(--dsw-alias-interactive-bg-hover);opacity:1}

/* ---------- 规则面板 ---------- */
.dp-panel{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);overflow:hidden;background:var(--dsw-alias-bg-layer-1)}
.dp-panel.dp-panel-hard{border-color:var(--dsw-alias-border-l2)}
.dp-panel-head{display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:.5px solid var(--dsw-alias-border-l2)}
.dp-panel-title{font-size:12px;font-weight:600;flex:1;letter-spacing:.02em}
.dp-rule-row{display:flex;align-items:center;gap:10px;padding:9px 16px;border-bottom:.5px solid var(--dsw-alias-border-l2)}
.dp-rule-row:last-child{border-bottom:none}
.dp-rule-row:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dp-rule-desc{flex:1;font-size:13px}
.dp-rule-raw{font-family:ui-monospace,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-tertiary);padding:0 4px}
.dp-rule-off{background:transparent}

/* ---------- 色点 ---------- */
.dp-dot{width:7px;height:7px;border-radius:50%;flex:none}
.dp-dot-hard{background:var(--dsw-alias-state-error-primary)}
.dp-dot-deny{background:var(--dsw-alias-state-error-primary);opacity:.55}
.dp-dot-ask{background:var(--dsw-alias-state-warn-primary)}
.dp-dot-allow{background:var(--dsw-alias-state-success-primary)}
.dp-dot-fallback{background:var(--dsw-alias-label-tertiary)}
.dp-dot-engine-error{background:#b48ead}

/* ---------- 行内小按钮 ---------- */
.dp-del{border:.5px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-tertiary);border-radius:6px;padding:3px 10px;font-size:12px;font-family:inherit;cursor:pointer;transition:color .12s,border-color .12s}
.dp-del:hover{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}
.dp-mini{border:.5px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);border-radius:6px;padding:2px 7px;font-size:11px;line-height:1.5;font-family:inherit;cursor:pointer;transition:color .12s,border-color .12s}
.dp-mini:hover:not(:disabled){color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}
.dp-mini:disabled{opacity:.3;cursor:default}
.dp-mini-text{min-width:42px}

/* ---------- 日志 ---------- */
.dp-log{max-height:220px;overflow:auto;display:flex;flex-direction:column;gap:3px;border-top:.5px solid var(--dsw-alias-border-l2);padding-top:8px}
.dp-logrow{display:flex;align-items:center;gap:8px;font-family:ui-monospace,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-tertiary);flex-wrap:wrap}
.dp-logrow b{color:var(--dsw-alias-label-primary);font-weight:600}

/* ---------- 提示与结果 ---------- */
.dp-empty{font-size:12px;color:var(--dsw-alias-label-secondary);padding:4px 0}
.dp-ok{color:var(--dsw-alias-state-success-primary);font-size:12px}
.dp-error{color:var(--dsw-alias-state-error-primary);font-size:12px}
.dp-footnote{font-size:11px;color:var(--dsw-alias-label-secondary);line-height:1.7}
.dp-result{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:var(--dsw-radius-md,8px);font-size:12px;color:#fff;flex-wrap:wrap}
.dp-result-hard,.dp-result-deny{background:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 55%,#000)}
.dp-result-ask{background:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 55%,#000)}
.dp-result-allow{background:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,#000)}
.dp-result-none{background:var(--dsw-alias-label-tertiary)}

/* ---------- 警告条 ---------- */
.dp-warn-card{border:.5px solid var(--dsw-alias-state-warn-primary);border-radius:var(--dsw-radius-md,10px);background:transparent;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.dp-warn-title{font-size:12px;font-weight:600;color:var(--dsw-alias-state-warn-primary)}

/* ---------- 徽章与浮层 ---------- */
.dp-badge-wrap{position:relative;display:inline-flex}
.dp-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600;border:.5px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer;transition:background .12s,border-color .12s}
.dp-badge:hover{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-label-tertiary)}
.dp-badge.dp-badge-off{opacity:.5}
.dp-badge.dp-badge-ask{border-color:var(--dsw-alias-state-warn-primary);color:var(--dsw-alias-state-warn-primary);animation:dp-ask-pulse 1.2s ease-in-out infinite}
@keyframes dp-ask-pulse{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 4px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 25%, transparent)}}
.dp-popover{position:absolute;bottom:calc(100% + 8px);right:0;z-index:50;width:max-content;max-width:340px;min-width:236px;padding:12px 13px;border-radius:var(--dsw-radius-panel,12px);border:.5px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);box-shadow:var(--dsw-elevation-prominent,0 10px 30px rgba(0,0,0,.22));font-size:11px;color:var(--dsw-alias-label-primary);display:flex;flex-direction:column;gap:7px;overflow:auto;overscroll-behavior:contain}
/* 上方空间不足时向下展开（避免浮层跑出视口顶部） */
.dp-popover.dp-pop-below{top:calc(100% + 8px);bottom:auto}
/* 门户版：挂在 document.body 下，用 fixed 贴着视口定位（坐标由 JS 算好），层级高过常规 chrome */
.dp-popover.dp-popover-portal{position:fixed;bottom:auto;right:auto;z-index:1000}
.dp-popover-row{display:flex;align-items:center;gap:6px}
.dp-popover-row>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:0 1 auto}
.dp-popover-row>b{flex:none}
.dp-popover b{font-weight:600}

@media (max-width: 1020px){ .dp-shellbody{grid-template-columns:minmax(0,1fr);padding:16px 16px 40px;gap:16px} }
`

    const DICT = {
      zh: {
        title: '🛡️ 权限控制',
        navTitle: '权限',
        scopeGlobal: '全局',
        scopeTitle: '规则作用域',
        scopeHint: 'workspace 规则与全局合并判定，永不允许永远胜出',
        subtitle: '控制 AI 能做什么。优先级：永不允许 > 不允许 > 每次询问 > 始终允许；永不允许即使在全访问（full access）模式下也生效。修改先暂存为本页草稿，点击「保存并应用」后才生效。',
        engineOn: '引擎已开启',
        engineShort: '引擎',
        engineOff: '引擎已关闭',
        engineAria: '切换权限引擎（保存后生效）',
        quickSensitiveTitle: '保护敏感目录',
        quickSensitiveDesc: '阻止写入 .ssh / .aws / AppData 等敏感位置',
        quickKeyfileTitle: '保护密钥文件',
        quickKeyfileDesc: '阻止写入 *.pem / *.key / *.env 等密钥文件',
        quickDangerousTitle: '拦截危险命令',
        quickDangerousDesc: '阻止 rm -rf、格式化磁盘等危险终端命令',
        editorTitle: '新增规则',
        editorHint: '点选即可生成，无需记语法',
        editorWhen: '当 AI 使用',
        editorAction: '动作',
        editorAdd: '添加规则',
        phPrefix: '如 .ssh 或 npm run',
        phSuffix: '如 .pem 或 .env',
        phContains: '如 secret 或 password',
        phWildcard: '如 *.pem 或 *secret*',
        actionHard: '永不允许',
        actionHardHint: '高于全访问，不可豁免',
        actionDeny: '不允许',
        actionDenyHint: '',
        actionAsk: '每次询问',
        actionAskHint: '全访问下自动放行',
        actionAllow: '始终允许',
        actionAllowHint: '',
        modeAll: '所有调用',
        modePrefix: '以…开头',
        modeSuffix: '以…结尾',
        modeContains: '包含…',
        modeWildcard: '通配符…',
        toolRead: '读取文件',
        toolWrite: '写入文件',
        toolEdit: '编辑文件',
        toolGlob: '查找文件',
        toolGrep: '搜索内容',
        toolReadImage: '读图片',
        toolPwsh: '终端命令',
        toolWebSearch: '网页搜索',
        toolWebFetch: '抓取网页',
        toolSubagent: '子代理',
        toolWorkflow: '工作流',
        ruleAll: '所有调用',
        ruleAny: '任意参数',
        ruleEndsWith: '以「{v}」结尾',
        ruleStartsWith: '以「{v}」开头',
        ruleContains: '包含「{v}」',
        panelCount: '{n} 条',
        panelEmpty: '暂无规则',
        del: '删除',
        dirtyYes: '⚠ 有未保存的修改 —— 保存前不会影响 AI 行为',
        dirtyNo: '✓ 无未保存修改，当前规则已生效',
        discard: '放弃修改',
        save: '保存并应用',
        saving: '保存中…',
        saved: '已保存并生效 ✓',
        presetApplied: '已加入草稿：新增 {n} 条硬规则（保存后生效）',
        errDuplicate: '已存在等价规则: {raw}',
        errSave: '保存失败，请重试',
        loading: '加载权限设置中…',
        unavailable: '权限设置不可用：{msg}',
        logTitle: '📋 决策日志',
        logHint: '最近 60 条 · 每 3 秒自动刷新',
        logEmpty: '暂无记录，AI 发起工具调用后这里会实时更新',
        decHard: '硬拒绝',
        decDeny: '拒绝',
        decAsk: '询问',
        decAllow: '允许',
        decFallback: '兜底',
        decEngineError: '引擎异常',
        srcPolicyNever: '全访问放行',
        testerTitle: '🧪 规则试算器',
        testerHint: '动手前先试算，看会命中哪条规则（按当前作用域）',
        testerRun: '试算',
        testNone: '无命中 · 走会话预设兜底',
        testHit: '命中 {raw}（{scope}）',
        testMerged: '合并 {n} 条',
        ruleInvalid: '⚠ 非法语法，此规则不生效',
        ruleDisabled: '已停用',
        ruleEnable: '启用',
        ruleDisable: '停用',
        moveUp: '上移',
        moveDown: '下移',
        orphansTitle: '存在失效的 workspace 规则',
        orphansHint: '这些 workspace 已不存在，其规则永远不会命中：{ids}',
        orphansClean: '清理',
        openConfig: '打开配置',
        openConfigFail: '跳转失败：{msg}',
        backToChat: '返回对话',
        panelTitle: '权限配置',
        effectiveTitle: '🔍 当前生效（合并视图）',
        effectiveHint: '该 workspace 会话的实际判定依据：全局 ∪ workspace 合并，优先级 永不允许 > 不允许 > 每次询问 > 始终允许',
        exportBtn: '导出 JSON',
        importBtn: '导入 JSON',
        urlImportBtn: '从 URL 导入',
        urlImportPlaceholder: '粘贴规则 JSON 的 URL（如 GitHub raw 链接）',
        urlImportGo: '拉取',
        badgeOn: '{n} 条权限规则生效中 · 点击查看详情',
        badgeOff: '权限引擎已关闭',
        badgePopoverHint: '在 设置 → 权限 中管理规则',
        badgeRecent: '最近决策',
        badgeBlocked: '已拦截 {n}',
        grantsTitle: '🔑 会话授予（"本会话总是允许"）',
        grantsEmpty: '暂无授予。审批弹窗选"本会话总是允许"后在此管理。',
        grantsRevoke: '撤销',
        grantsSession: '会话',
        exportSanitized: '导出(脱敏)',
        sanitizedNote: '已将用户名路径替换为 ~',
        exportLog: '导出日志',
        askTitle: '⚠ 待确认',
        askOnce: '仅本次允许',
        askAlways: '本会话总是允许',
        askDeny: '拒绝',
        importOk: '已导入规则到草稿（保存后生效）',
        importFail: '导入失败：{msg}',
        footnote: '💡 通配符（文件类工具）：*.pem = 文件名以 .pem 结尾；*secret* = 路径包含 secret；prefix* = 以 prefix 开头；* 单独 = 全部。不带通配符的片段（如 .ssh、appdata）匹配路径任意位置。绝对路径（C:\\、/）按完整前缀匹配。所有修改先进入本页草稿，点击「保存并应用」后立即生效并写入 dsh-permissions-state.json（原子写入 + .bak 备份，跨重启保留）；「放弃修改」恢复为上次保存的状态。workspace 级规则可在上方作用域切换器中分别配置，与全局合并判定、永不允许永远胜出。引擎关闭时所有规则透明（包括永不允许）。',
      },
      en: {
        title: '🛡️ Permissions',
        navTitle: 'Permissions',
        scopeGlobal: 'Global',
        scopeTitle: 'Rule scope',
        scopeHint: 'Workspace rules merge with global; never-allow always wins',
        subtitle: 'Control what the AI can do. Precedence: never allow > deny > ask every time > always allow; never-allow stays enforced even under full access. Edits stay staged as a draft and take effect only after Save & Apply.',
        engineOn: 'Engine on',
        engineShort: 'Engine',
        engineOff: 'Engine off',
        engineAria: 'Toggle the rules engine (applies on save)',
        quickSensitiveTitle: 'Protect sensitive dirs',
        quickSensitiveDesc: 'Block writes to .ssh / .aws / AppData and similar locations',
        quickKeyfileTitle: 'Protect key files',
        quickKeyfileDesc: 'Block writes to *.pem / *.key / *.env and similar key files',
        quickDangerousTitle: 'Block dangerous commands',
        quickDangerousDesc: 'Block rm -rf, disk format and similar dangerous commands',
        editorTitle: 'Add rule',
        editorHint: 'Point and click — no syntax needed',
        editorWhen: 'When the AI uses',
        editorAction: 'Action',
        editorAdd: 'Add rule',
        phPrefix: 'e.g. .ssh or npm run',
        phSuffix: 'e.g. .pem or .env',
        phContains: 'e.g. secret or password',
        phWildcard: 'e.g. *.pem or *secret*',
        actionHard: 'Never allow',
        actionHardHint: 'Above full access, not exemptable',
        actionDeny: 'Deny',
        actionDenyHint: '',
        actionAsk: 'Ask every time',
        actionAskHint: 'Auto-allowed under full access',
        actionAllow: 'Always allow',
        actionAllowHint: '',
        modeAll: 'All calls',
        modePrefix: 'starts with…',
        modeSuffix: 'ends with…',
        modeContains: 'contains…',
        modeWildcard: 'wildcard…',
        toolRead: 'Read files',
        toolWrite: 'Write files',
        toolEdit: 'Edit files',
        toolGlob: 'Find files',
        toolGrep: 'Search content',
        toolReadImage: 'Read images',
        toolPwsh: 'Terminal commands',
        toolWebSearch: 'Web search',
        toolWebFetch: 'Fetch web pages',
        toolSubagent: 'Subagents',
        toolWorkflow: 'Workflows',
        ruleAll: 'all calls',
        ruleAny: 'any argument',
        ruleEndsWith: 'ends with "{v}"',
        ruleStartsWith: 'starts with "{v}"',
        ruleContains: 'contains "{v}"',
        panelCount: '{n} rules',
        panelEmpty: 'No rules yet',
        del: 'Delete',
        dirtyYes: '⚠ Unsaved changes — they do not affect the AI until saved',
        dirtyNo: '✓ No unsaved changes; current rules are live',
        discard: 'Discard',
        save: 'Save & Apply',
        saving: 'Saving…',
        saved: 'Saved & applied ✓',
        presetApplied: 'Added to draft: {n} hard rules (applies on save)',
        errDuplicate: 'Equivalent rule exists: {raw}',
        errSave: 'Save failed, please retry',
        loading: 'Loading permission settings…',
        unavailable: 'Permission settings unavailable: {msg}',
        logTitle: '📋 Decision log',
        logHint: 'Last 60 entries · auto-refreshes every 3s',
        logEmpty: 'No entries yet — they appear here as the AI makes tool calls',
        decHard: 'Blocked (hard)',
        decDeny: 'Denied',
        decAsk: 'Asked',
        decAllow: 'Allowed',
        decFallback: 'Preset',
        decEngineError: 'Engine error',
        srcPolicyNever: 'full-access pass',
        testerTitle: '🧪 Rule tester',
        testerHint: 'Dry-run a call before acting — which rule would it hit (current scope)',
        testerRun: 'Test',
        testNone: 'No match · falls through to the session preset',
        testHit: 'hits {raw} ({scope})',
        testMerged: '{n} rules merged',
        ruleInvalid: '⚠ Invalid syntax — this rule is inert',
        ruleDisabled: 'disabled',
        ruleEnable: 'Enable',
        ruleDisable: 'Disable',
        moveUp: 'Move up',
        moveDown: 'Move down',
        orphansTitle: 'Stale workspace rules',
        orphansHint: 'These workspaces no longer exist, so their rules never apply: {ids}',
        orphansClean: 'Clean up',
        openConfig: 'Open settings',
        openConfigFail: 'Could not open: {msg}',
        backToChat: 'Back to chat',
        panelTitle: 'Permission settings',
        effectiveTitle: '🔍 Effective (merged view)',
        effectiveHint: 'What a session in this workspace is actually judged by: global ∪ workspace merged, priority never-allow > deny > ask > always-allow',
        exportBtn: 'Export JSON',
        importBtn: 'Import JSON',
        urlImportBtn: 'From URL',
        urlImportPlaceholder: 'Paste a rules-JSON URL (e.g. a GitHub raw link)',
        urlImportGo: 'Fetch',
        badgeOn: '{n} permission rules active · click for details',
        badgeOff: 'Permissions engine off',
        badgePopoverHint: 'Manage rules in Settings → Permissions',
        badgeRecent: 'Recent decisions',
        badgeBlocked: '{n} blocked',
        grantsTitle: '🔑 Session grants ("always this session")',
        grantsEmpty: 'No grants yet. Choose "Always this session" in an approval to manage them here.',
        grantsRevoke: 'Revoke',
        grantsSession: 'session',
        exportSanitized: 'Export (sanitized)',
        sanitizedNote: 'Username paths replaced with ~',
        exportLog: 'Export log',
        askTitle: '⚠ Pending confirmation',
        askOnce: 'Allow once',
        askAlways: 'Always this session',
        askDeny: 'Deny',
        importOk: 'Rules imported into the draft (applies on save)',
        importFail: 'Import failed: {msg}',
        footnote: '💡 Wildcards (file tools): *.pem = path ends with .pem; *secret* = path contains secret; prefix* = starts with prefix; bare * = everything. Non-wildcard segments (.ssh, appdata) match anywhere in the path. Absolute paths (C:\\, /) match as full prefixes. All edits stay staged until Save & Apply, then take effect immediately and persist to dsh-permissions-state.json (atomic write + .bak backup) across restarts; Discard restores the last saved state. Workspace-scoped rules are configured in the scope switcher above and merge with global (never-allow always wins). Turning the engine off disables all rules, including never-allow.',
      },
    }

    const ACTION_KEYS = ['hard', 'deny', 'ask', 'allow']
    const ACTION_META = {
      hard: { cls: 'dp-a-hard', labelKey: 'actionHard', hintKey: 'actionHardHint' },
      deny: { cls: 'dp-a-deny', labelKey: 'actionDeny', hintKey: 'actionDenyHint' },
      ask: { cls: 'dp-a-ask', labelKey: 'actionAsk', hintKey: 'actionAskHint' },
      allow: { cls: 'dp-a-allow', labelKey: 'actionAllow', hintKey: 'actionAllowHint' },
    }
    const FILE_TOOL_NAMES = ['read', 'write', 'edit', 'glob', 'grep', 'read_image']
    const TOOL_KEY_OF = {
      read: 'toolRead', write: 'toolWrite', edit: 'toolEdit', glob: 'toolGlob',
      grep: 'toolGrep', read_image: 'toolReadImage', pwsh: 'toolPwsh',
      web_search: 'toolWebSearch', web_fetch: 'toolWebFetch', subagent: 'toolSubagent', workflow: 'toolWorkflow',
    }
    const TOOL_OPTIONS = [
      { name: 'read' }, { name: 'write' }, { name: 'edit' }, { name: 'glob' },
      { name: 'grep' }, { name: 'read_image' }, { name: 'pwsh' },
      { name: 'web_search' }, { name: 'web_fetch' }, { name: 'subagent' }, { name: 'workflow' },
    ]
    const SENSITIVE_PRESET = ['write(.ssh)', 'edit(.ssh)', 'write(.aws)', 'edit(.aws)', 'write(.gnupg)', 'edit(.gnupg)', 'write(appdata)', 'edit(appdata)']
    const DANGEROUS_PRESET = ['pwsh(rm -rf *)', 'pwsh(Remove-Item -Recurse)', 'pwsh(del /s)', 'pwsh(rd /s)', 'pwsh(format)']
    const KEYFILE_PRESET = ['write(*.pem)', 'edit(*.pem)', 'write(*.key)', 'edit(*.key)', 'write(*.env)', 'edit(*.env)', 'write(*.htpasswd)', 'edit(*.htpasswd)']

    function interp(template, params) {
      if (!params) return template
      return template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match))
    }

    // 惰性接入 locale 服务：首次渲染时才绑定，避免与 locale 插件的加载顺序耦合。
    function makeTranslator(ctx) {
      let face
      let unregister
      let unsub
      let snap = 0
      const listeners = new Set()
      const ensure = () => {
        if (face !== undefined) return
        const locale = ctx.get('locale')
        if (locale === undefined) return
        unregister = locale.register('dsh-permissions', DICT)
        face = locale.bind('dsh-permissions')
        unsub = locale.subscribe(() => {
          snap += 1
          for (const cb of listeners) cb()
        })
      }
      ctx.effect(() => () => {
        if (unsub !== undefined) unsub()
        if (unregister !== undefined) unregister()
      }, 'dsh-permissions-client: locale dicts')
      return {
        t(key, params) {
          ensure()
          if (face !== undefined) return face(key, params)
          return interp(DICT.zh[key] ?? key, params)
        },
        subscribe(cb) {
          listeners.add(cb)
          return () => listeners.delete(cb)
        },
        getSnapshot() {
          ensure()
          return snap
        },
      }
    }

    // 停用约定：'!' 前缀（如 "!pwsh"）。引擎的语法正则不认 '!'，天然跳过这些规则，
    // 旧版插件也把它们当非法规则忽略——所以停用是"向后兼容的惰性状态"。
    const DISABLED_PREFIX = '!'
    const isRuleDisabled = (raw) => String(raw).trim().startsWith(DISABLED_PREFIX)
    const bareRule = (raw) => (isRuleDisabled(raw) ? String(raw).trim().slice(DISABLED_PREFIX.length) : String(raw))

    // 与引擎同构的语法校验（用于面板即时标注非法规则）；停用规则按"本身合法"处理
    function isValidRule(raw) {
      const text = bareRule(raw).trim()
      const m = /^([A-Za-z0-9_-]+)(?:\((.+)\))?$/.exec(text)
      if (!m) return false
      if (m[2] !== undefined && m[2] === '') return false
      return true
    }

    function describeRule(raw, t) {
      const text = bareRule(raw)
      const m = /^([A-Za-z0-9_-]+)(?:\((.+)\))?$/.exec(text)
      if (!m) return text
      const toolKey = TOOL_KEY_OF[m[1]]
      const tool = toolKey ? t(toolKey) : m[1]
      if (!m[2]) return tool + ' · ' + t('ruleAll')
      const v = m[2]
      if (v === '*') return tool + ' · ' + t('ruleAny')
      if (v.startsWith('*') && v.endsWith('*') && v.length > 2) return tool + ' · ' + t('ruleContains', { v: v.slice(1, -1) })
      if (v.startsWith('*')) return tool + ' · ' + t('ruleEndsWith', { v: v.slice(1) })
      if (v.endsWith('*')) return tool + ' · ' + t('ruleStartsWith', { v: v.slice(0, -1) })
      return tool + ' · ' + t('ruleStartsWith', { v })
    }

    function PermissionsSettingsPage(props) {
      const translator = props.translator
      useSyncExternalStore(translator.subscribe, translator.getSnapshot)
      const t = translator.t
      const onBack = props.onBack
      // workspace 列表来自引擎自己的路由：设置页与主面板都能用，不依赖各 slot 的 owner props 形状
      const [workspaceItems, setWorkspaceItems] = React.useState([])
      const [draft, setDraft] = React.useState(null)
      const [saved, setSaved] = React.useState(null)
      const [scope, setScope] = React.useState('global')
      const [loadError, setLoadError] = React.useState('')
      const [saving, setSaving] = React.useState(false)
      const [bAction, setBAction] = React.useState('hard')
      const [bTool, setBTool] = React.useState('write')
      const [bMatch, setBMatch] = React.useState('prefix')
      const [bValue, setBValue] = React.useState('.ssh')
      const [msg, setMsg] = React.useState('')
      const [err, setErr] = React.useState('')
      const [log, setLog] = React.useState([])
      const [hits, setHits] = React.useState([])
      const [grants, setGrants] = React.useState([])
      const [testTool, setTestTool] = React.useState('write')
      const [testArg, setTestArg] = React.useState('~/.ssh/id_rsa')
      const [testResult, setTestResult] = React.useState(null)
      const [urlOpen, setUrlOpen] = React.useState(false)
      const [urlValue, setUrlValue] = React.useState('')
      const fileInputRef = React.useRef(null)

      React.useEffect(() => {
        let alive = true
        const refreshLog = () => {
          // 页面不可见时跳过：后台标签页不该持续打请求
          if (document.hidden) return
          fetch('/api/dperm/log?limit=60')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setLog(j.entries) })
            .catch(() => {})
          fetch('/api/dperm/stats')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setHits(j.hits) })
            .catch(() => {})
          fetch('/api/dperm/grants')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setGrants(j.grants) })
            .catch(() => {})
        }
        // workspace 列表变化很慢：挂载时取一次 + 切回前台再取一次即可
        const refreshWorkspaces = () => {
          fetch('/api/dperm/workspaces')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setWorkspaceItems(Array.isArray(j.workspaces) ? j.workspaces : []) })
            .catch(() => {})
        }
        // 切回前台立刻刷新一次，避免等下一个轮询周期
        const onVisible = () => { if (!document.hidden) { refreshLog(); refreshWorkspaces() } }
        document.addEventListener('visibilitychange', onVisible)
        refreshWorkspaces()
        refreshLog()
        const timer = setInterval(refreshLog, 3000)
        return () => { alive = false; clearInterval(timer); document.removeEventListener('visibilitychange', onVisible) }
      }, [])

      React.useEffect(() => {
        let alive = true
        fetch('/api/dperm/rules')
          .then((r) => r.json())
          .then((j) => {
            if (!alive) return
            if (j && j.ok) { setDraft(j.value); setSaved(j.value); try { window.dispatchEvent(new CustomEvent('dsh-permissions-changed')) } catch (e) {} }
            else setLoadError((j && j.error) || t('errSave'))
          })
          .catch((e) => { if (alive) setLoadError(String(e)) })
        return () => { alive = false }
      }, [])

      if (draft === null && loadError === '') {
        return React.createElement('div', { className: 'dp-page' },
          React.createElement('div', { className: 'dp-empty' }, t('loading')))
      }
      if (draft === null) {
        return React.createElement('div', { className: 'dp-page' },
          React.createElement('div', { className: 'dp-error' }, t('unavailable', { msg: loadError })))
      }

      const dirty = JSON.stringify(draft) !== JSON.stringify(saved)

      function update(field, next) {
        setMsg('')
        setErr('')
        setDraft(Object.assign({}, draft, { [field]: next }))
      }
      function currentSet() {
        if (scope === 'global') return draft
        const id = scope.slice(3)
        const ws = draft.workspaces || {}
        return ws[id] || { hard: [], deny: [], ask: [], allow: [] }
      }
      function writeRuleField(field, next) {
        setMsg('')
        setErr('')
        if (scope === 'global') {
          setDraft(Object.assign({}, draft, { [field]: next }))
          return
        }
        const id = scope.slice(3)
        const ws = Object.assign({}, draft.workspaces || {})
        const cur = ws[id] || { hard: [], deny: [], ask: [], allow: [] }
        ws[id] = Object.assign({}, cur, { [field]: next })
        setDraft(Object.assign({}, draft, { workspaces: ws }))
      }
      function saveDraft() {
        setSaving(true)
        setMsg('')
        setErr('')
        fetch('/api/dperm/rules', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(draft),
        })
          .then((r) => r.json())
          .then((j) => {
            setSaving(false)
            if (j && j.ok) { setDraft(j.value); setSaved(j.value); setMsg(t('saved')); try { window.dispatchEvent(new CustomEvent('dsh-permissions-changed')) } catch (e) {} }
            else setErr((j && j.error) || t('errSave'))
          })
          .catch((e) => { setSaving(false); setErr(String(e)) })
      }
      function discardDraft() {
        setMsg('')
        setErr('')
        setDraft(saved)
      }
      function buildValue() {
        const raw = bValue.trim()
        if (raw === '') return bTool
        if (bMatch === 'suffix') return bTool + '(*' + raw + ')'
        if (bMatch === 'contains') return bTool + '(*' + raw + '*)'
        return bTool + '(' + raw + ')'
      }
      function addRule() {
        const raw = buildValue()
        const set = currentSet()
        const list = set[bAction] || []
        if (list.indexOf(raw) >= 0) { setErr(t('errDuplicate', { raw })); return }
        writeRuleField(bAction, list.concat([raw]))
      }
      function removeRule(action, index) {
        const list = (currentSet()[action] || []).slice()
        list.splice(index, 1)
        writeRuleField(action, list)
      }
      // 启用/停用：切换 '!' 前缀（停用的规则引擎天然跳过，可随时恢复而非删除）
      function toggleRule(action, index) {
        const list = (currentSet()[action] || []).slice()
        if (index < 0 || index >= list.length) return
        list[index] = isRuleDisabled(list[index])
          ? list[index].trim().slice(DISABLED_PREFIX.length)
          : DISABLED_PREFIX + list[index].trim()
        writeRuleField(action, list)
      }
      // 同 action 内调整顺序：规则按数组顺序首次命中，顺序会影响判定结果
      function moveRule(action, index, delta) {
        const list = (currentSet()[action] || []).slice()
        const target = index + delta
        if (index < 0 || index >= list.length || target < 0 || target >= list.length) return
        const [moved] = list.splice(index, 1)
        list.splice(target, 0, moved)
        writeRuleField(action, list)
      }
      // 失效 workspace 规则：draft 里存在、但 registry 里已经没有的 workspace
      const workspaceIds = new Set(workspaceItems.map((w) => String(w.id)))
      const orphanIds = workspaceItems.length === 0
        ? [] // 拿不到 workspace 列表时不做判断，避免误报
        : Object.keys(draft.workspaces || {}).filter((id) => !workspaceIds.has(id))
      function cleanupOrphans() {
        const ws = Object.assign({}, draft.workspaces || {})
        for (const id of orphanIds) delete ws[id]
        setDraft(Object.assign({}, draft, { workspaces: ws }))
        setMsg('')
        setErr('')
      }
      function applyPreset(kind) {
        const list = kind === 'sensitive' ? SENSITIVE_PRESET : kind === 'dangerous' ? DANGEROUS_PRESET : KEYFILE_PRESET
        const next = (currentSet().hard || []).slice()
        let added = 0
        for (const raw of list) if (next.indexOf(raw) < 0) { next.push(raw); added++ }
        setMsg(t('presetApplied', { n: added }))
        writeRuleField('hard', next)
      }
      function pickTool(next) {
        setBTool(next)
        if (!FILE_TOOL_NAMES.includes(next) && ['suffix', 'contains', 'wildcard'].includes(bMatch)) setBMatch('prefix')
      }
      function runTest() {
        const q = new URLSearchParams({ tool: testTool, arg: testArg })
        if (scope !== 'global') q.set('workspaceId', scope.slice(3))
        fetch('/api/dperm/match-test?' + q.toString())
          .then((r) => r.json())
          .then((j) => { if (j && j.ok) setTestResult(j) })
          .catch(() => {})
      }
      function downloadFile(name, content, type) {
        const blob = new Blob([content], { type: type || 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = name
        a.click()
        URL.revokeObjectURL(url)
      }
      function exportRules(sanitize) {
        let text = JSON.stringify(draft, null, 2)
        if (sanitize) {
          // 脱敏：把本机用户路径替换为 ~（C:\Users\x / /home/x / /Users/x）
          text = text.replace(/(?:[A-Za-z]:\\+Users\\+)[^\\/"]+/g, '~')
          text = text.replace(/(?:\/+(?:home|Users)\/+)[^/"\s]+/g, '~')
          setMsg(t('sanitizedNote'))
        }
        downloadFile(sanitize ? 'dsh-permissions-rules.sanitized.json' : 'dsh-permissions-rules.json', text)
      }
      function exportLogCsv() {
        fetch('/api/dperm/log?limit=200')
          .then((r) => r.json())
          .then((j) => {
            if (!j || !j.ok) return
            const esc = (s) => '"' + String(s === undefined || s === null ? '' : s).replace(/"/g, '""') + '"'
            const rows = [['seq', 'decision', 'source', 'tool', 'arg', 'ruleRaw'].join(',')]
            for (const e of j.entries.slice().reverse()) {
              rows.push([e.seq, e.decision, e.source, esc(e.tool), esc(e.arg), esc(e.ruleRaw || '')].join(','))
            }
            downloadFile('dsh-permissions-log.csv', rows.join('\n'), 'text/csv')
          })
          .catch(() => {})
      }
      function revokeGrant(g) {
        fetch('/api/dperm/grants/revoke', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ session: g.sessionId, key: g.source + '|' + g.action + '|' + g.raw }),
        })
          .then((r) => r.json())
          .then((j) => { if (j && j.ok) setGrants((prev) => prev.filter((x) => !(x.sessionId === g.sessionId && x.raw === g.raw && x.action === g.action && x.source === g.source))) })
          .catch(() => {})
      }
      function importRules(file) {
        const reader = new FileReader()
        reader.onload = () => {
          try {
            applyImported(JSON.parse(String(reader.result)))
          } catch (e) {
            setMsg('')
            setErr(t('importFail', { msg: e instanceof Error ? e.message : String(e) }))
          }
        }
        reader.readAsText(file)
      }
      function applyImported(parsed) {
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object')
        for (const k of ['hard', 'deny', 'ask', 'allow']) {
          if (parsed[k] !== undefined && !Array.isArray(parsed[k])) throw new Error(k + ' must be an array')
        }
        setMsg('')
        setErr('')
        setDraft(parsed)
        setMsg(t('importOk'))
      }
      function importFromUrl() {
        const url = urlValue.trim()
        if (url === '') return
        fetch(url)
          .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
          .then((j) => { applyImported(j); setUrlOpen(false); setUrlValue('') })
          .catch((e) => { setMsg(''); setErr(t('importFail', { msg: e instanceof Error ? e.message : String(e) })) })
      }

      const head = React.createElement('div', { className: 'dp-header' },
        React.createElement('div', null,
          onBack ? React.createElement('button', { className: 'dp-back', onClick: onBack }, '← ' + t('backToChat')) : null,
          React.createElement('h2', { className: 'dp-title' }, t('title')),
          React.createElement('p', { className: 'dp-subtitle' }, t('subtitle')),
        ),
        React.createElement('div', { className: 'dp-bar' },
          React.createElement('span', { className: 'dp-hint' }, draft.enabled ? t('engineOn') : t('engineOff')),
          React.createElement('button', {
            className: draft.enabled ? 'dp-switch dp-on' : 'dp-switch',
            'aria-label': t('engineAria'),
            onClick: () => update('enabled', !draft.enabled),
          }),
        ),
      )

      const scopeName = scope === 'global' ? t('scopeGlobal') : (() => {
        const id = scope.slice(3)
        const w = workspaceItems.find((item) => String(item.id) === id)
        return w ? w.title : id.slice(0, 8)
      })()
      // 作用域选择器：workspace 可能有几十个，按钮网格会占满整栏 → 用下拉框
      const totalOf = (rules) => rules
        ? ((rules.hard || []).length + (rules.deny || []).length + (rules.ask || []).length + (rules.allow || []).length)
        : 0
      const scopeOptions = [React.createElement('option', { key: 'global', value: 'global' },
        t('scopeGlobal') + ' · ' + totalOf(draft))]
      for (const w of workspaceItems) {
        const id = String(w.id)
        const count = totalOf((draft.workspaces || {})[id])
        scopeOptions.push(React.createElement('option', { key: id, value: 'ws:' + id },
          w.title + (count > 0 ? ' · ' + count : '')))
      }
      const scopeCard = React.createElement('div', { className: 'dp-card' },
        React.createElement('div', { className: 'dp-card-head' },
          React.createElement('span', { className: 'dp-card-title' }, '📁 ' + t('scopeTitle')),
          React.createElement('span', { className: 'dp-hint' }, t('scopeHint')),
        ),
        React.createElement('div', { className: 'dp-bar' },
          React.createElement('select', {
            className: 'dp-select dp-scope-select',
            value: scope,
            'aria-label': t('scopeTitle'),
            onChange: (e) => setScope(e.target.value),
          }, scopeOptions),
        ),
      )

      const quickGrid = React.createElement('div', { className: 'dp-quickgrid' },
        React.createElement('button', { className: 'dp-quick', onClick: () => applyPreset('sensitive') },
          React.createElement('span', { className: 'dp-quick-emoji' }, '🔐'),
          React.createElement('span', null,
            React.createElement('div', { className: 'dp-quick-title' }, t('quickSensitiveTitle')),
            React.createElement('div', { className: 'dp-quick-desc' }, t('quickSensitiveDesc')),
          ),
        ),
        React.createElement('button', { className: 'dp-quick', onClick: () => applyPreset('keyfile') },
          React.createElement('span', { className: 'dp-quick-emoji' }, '🔑'),
          React.createElement('span', null,
            React.createElement('div', { className: 'dp-quick-title' }, t('quickKeyfileTitle')),
            React.createElement('div', { className: 'dp-quick-desc' }, t('quickKeyfileDesc')),
          ),
        ),
        React.createElement('button', { className: 'dp-quick', onClick: () => applyPreset('dangerous') },
          React.createElement('span', { className: 'dp-quick-emoji' }, '⚠️'),
          React.createElement('span', null,
            React.createElement('div', { className: 'dp-quick-title' }, t('quickDangerousTitle')),
            React.createElement('div', { className: 'dp-quick-desc' }, t('quickDangerousDesc')),
          ),
        ),
      )

      const actionBtns = ACTION_KEYS.map((a) => React.createElement('button', {
        key: a,
        className: bAction === a ? 'dp-action-btn ' + ACTION_META[a].cls + ' dp-on' : 'dp-action-btn ' + ACTION_META[a].cls,
        title: t(ACTION_META[a].hintKey),
        onClick: () => setBAction(a),
      }, t(ACTION_META[a].labelKey)))

      const isFileTool = FILE_TOOL_NAMES.includes(bTool)
      const matchModes = [
        { key: 'all', labelKey: 'modeAll' },
        { key: 'prefix', labelKey: 'modePrefix' },
        { key: 'suffix', labelKey: 'modeSuffix', fileOnly: true },
        { key: 'contains', labelKey: 'modeContains', fileOnly: true },
        { key: 'wildcard', labelKey: 'modeWildcard', fileOnly: true },
      ]
      const matchBtns = matchModes.filter((m) => !m.fileOnly || isFileTool).map((m) => React.createElement('button', {
        key: m.key,
        className: bMatch === m.key ? 'dp-mode-btn dp-on' : 'dp-mode-btn',
        onClick: () => setBMatch(m.key),
      }, t(m.labelKey)))
      const placeholderKeys = { prefix: 'phPrefix', suffix: 'phSuffix', contains: 'phContains', wildcard: 'phWildcard' }

      const editor = React.createElement('div', { className: 'dp-card' },
        React.createElement('div', { className: 'dp-card-head' },
          React.createElement('span', { className: 'dp-card-title' }, t('editorTitle') + ' · ' + scopeName),
          React.createElement('span', { className: 'dp-hint' }, t('editorHint')),
        ),
        React.createElement('div', { className: 'dp-bar' },
          React.createElement('span', { className: 'dp-hint' }, t('editorWhen')),
          React.createElement('select', { className: 'dp-select', value: bTool, onChange: (e) => pickTool(e.target.value) },
            TOOL_OPTIONS.map((opt) => React.createElement('option', { key: opt.name, value: opt.name }, t(TOOL_KEY_OF[opt.name]) + ' (' + opt.name + ')'))),
          React.createElement('div', { className: 'dp-mode-seg' }, matchBtns),
          bMatch === 'all'
            ? null
            : React.createElement('input', {
              className: 'dp-input',
              value: bValue,
              style: { flex: 1, minWidth: 130 },
              placeholder: t(placeholderKeys[bMatch] || 'phPrefix'),
              onChange: (e) => setBValue(e.target.value),
            }),
        ),
        React.createElement('div', { className: 'dp-bar' },
          React.createElement('span', { className: 'dp-hint' }, t('editorAction')),
          React.createElement('div', { className: 'dp-action-seg' }, actionBtns),
          React.createElement('span', { className: 'dp-chip' }, buildValue()),
          React.createElement('span', { className: 'dp-hint' }, describeRule(buildValue(), t)),
          React.createElement('span', { style: { flex: 1 } }),
          React.createElement('button', { className: 'dp-btn', onClick: addRule }, t('editorAdd')),
        ),
      )

      const panels = ACTION_KEYS.map((a) => {
        const rows = currentSet()[a] || []
        const meta = ACTION_META[a]
        const children = []
        if (rows.length === 0) {
          children.push(React.createElement('div', { key: 'empty', className: 'dp-empty', style: { padding: '8px 14px' } }, t('panelEmpty')))
        }
        rows.forEach((raw, i) => {
          const ok = isValidRule(raw)
          const off = isRuleDisabled(raw)
          const hitCount = (() => {
            const entry = hits.find((h) => h.action === a && h.raw === bareRule(raw).trim() && h.source === scope)
            return entry ? entry.count : 0
          })()
          children.push(React.createElement('div', {
            key: 'r' + i,
            className: off ? 'dp-rule-row dp-rule-off' : 'dp-rule-row',
            title: ok ? undefined : t('ruleInvalid'),
          },
            React.createElement('span', { className: 'dp-dot dp-dot-' + a, style: ok ? (off ? { opacity: .35 } : undefined) : { background: '#b48ead' } }),
            React.createElement('span', {
              className: 'dp-rule-desc',
              style: ok ? (off ? { opacity: .5, textDecoration: 'line-through' } : undefined) : { color: 'var(--dsw-alias-state-warn-primary)' },
            }, describeRule(raw, t) + (ok ? (off ? '  (' + t('ruleDisabled') + ')' : '') : '  ' + t('ruleInvalid'))),
            hitCount > 0 ? React.createElement('span', { className: 'dp-hint', style: { fontWeight: 600, whiteSpace: 'nowrap' } }, '×' + hitCount) : null,
            React.createElement('code', { className: 'dp-rule-raw' }, raw),
            React.createElement('button', {
              className: 'dp-mini',
              title: t('moveUp'),
              disabled: i === 0,
              onClick: () => moveRule(a, i, -1),
            }, '↑'),
            React.createElement('button', {
              className: 'dp-mini',
              title: t('moveDown'),
              disabled: i === rows.length - 1,
              onClick: () => moveRule(a, i, 1),
            }, '↓'),
            React.createElement('button', {
              className: 'dp-mini dp-mini-text',
              title: off ? t('ruleEnable') : t('ruleDisable'),
              onClick: () => toggleRule(a, i),
            }, off ? t('ruleEnable') : t('ruleDisable')),
            React.createElement('button', { className: 'dp-del', onClick: () => removeRule(a, i) }, t('del')),
          ))
        })
        return React.createElement('div', { key: a, className: a === 'hard' ? 'dp-panel dp-panel-hard' : 'dp-panel' },
          React.createElement('div', { className: 'dp-panel-head' },
            React.createElement('span', { className: 'dp-dot dp-dot-' + a }),
            React.createElement('span', { className: 'dp-panel-title' }, t(meta.labelKey) + ' · ' + t('panelCount', { n: rows.length })),
            React.createElement('span', { className: 'dp-hint' }, t(meta.hintKey)),
          ),
          children,
        )
      })

      const dirtyBar = React.createElement('div', {
        className: 'dp-card',
        style: dirty ? { borderColor: 'var(--dsw-alias-state-warn-primary)' } : undefined,
      },
        React.createElement('div', { className: 'dp-bar' },
          React.createElement('span', { className: dirty ? 'dp-hint' : 'dp-ok', style: dirty ? { color: 'var(--dsw-alias-state-warn-primary)' } : undefined },
            dirty ? t('dirtyYes') : t('dirtyNo')),
          React.createElement('span', { style: { flex: 1 } }),
          React.createElement('input', {
            ref: fileInputRef,
            type: 'file',
            accept: 'application/json,.json',
            style: { display: 'none' },
            onChange: (e) => { const f = e.target.files && e.target.files[0]; if (f) importRules(f); e.target.value = '' },
          }),
          React.createElement('button', { className: 'dp-btn-ghost dp-btn', onClick: () => setUrlOpen(!urlOpen) }, t('urlImportBtn')),
          React.createElement('button', { className: 'dp-btn-ghost dp-btn', onClick: () => fileInputRef.current.click() }, t('importBtn')),
          React.createElement('button', { className: 'dp-btn-ghost dp-btn', onClick: () => exportRules(false) }, t('exportBtn')),
          React.createElement('button', { className: 'dp-btn-ghost dp-btn', onClick: () => exportRules(true) }, t('exportSanitized')),
          React.createElement('button', { className: 'dp-btn-ghost dp-btn', disabled: !dirty, onClick: discardDraft }, t('discard')),
          React.createElement('button', { className: 'dp-btn', disabled: !dirty || saving, onClick: saveDraft }, saving ? t('saving') : t('save')),
        ),
        urlOpen ? React.createElement('div', { className: 'dp-bar' },
          React.createElement('input', {
            className: 'dp-input',
            value: urlValue,
            style: { flex: 1, minWidth: 240 },
            placeholder: t('urlImportPlaceholder'),
            onChange: (e) => setUrlValue(e.target.value),
            onKeyDown: (e) => { if (e.key === 'Enter') importFromUrl() },
          }),
          React.createElement('button', { className: 'dp-btn', onClick: importFromUrl }, t('urlImportGo')),
        ) : null,
      )

      // 生效视图：workspace 作用域时展示 global ∪ ws 的合并判定顺序
      let effectiveCard = null
      if (scope !== 'global') {
        const mergedList = []
        for (const a of ACTION_KEYS) {
          for (const raw of (draft[a] || [])) mergedList.push({ action: a, raw, from: 'global' })
          const wsSet = (draft.workspaces || {})[scope.slice(3)]
          if (wsSet) for (const raw of (wsSet[a] || [])) mergedList.push({ action: a, raw, from: 'ws' })
        }
        const wsSetNow = (draft.workspaces || {})[scope.slice(3)]
        const wsTotal = wsSetNow ? ACTION_KEYS.reduce((n, a) => n + (wsSetNow[a] || []).length, 0) : 0
        effectiveCard = React.createElement('div', { className: 'dp-card' },
          React.createElement('div', { className: 'dp-card-head' },
            React.createElement('span', { className: 'dp-card-title' }, t('effectiveTitle') + ' · ' + scopeName),
            React.createElement('span', { className: 'dp-hint' }, t('effectiveHint')),
          ),
          React.createElement('div', { className: 'dp-log' },
            mergedList.length === 0
              ? React.createElement('div', { className: 'dp-empty' }, t('panelEmpty'))
              : mergedList.map((r, i) => React.createElement('div', { key: 'e' + i, className: 'dp-logrow' },
                React.createElement('span', { className: 'dp-dot dp-dot-' + r.action }),
                React.createElement('b', null, t(ACTION_META[r.action].labelKey)),
                React.createElement('span', null, r.raw),
                React.createElement('span', null, r.from === 'ws' ? '· ws' : ''))),
          ),
          wsTotal === 0 ? React.createElement('div', { className: 'dp-hint' }, t('scopeGlobal') + ' · ' + mergedList.length) : null,
        )
      }

      const DEC_OF = {
        hard: ['decHard', 'dp-dot-hard'],
        deny: ['decDeny', 'dp-dot-deny'],
        ask: ['decAsk', 'dp-dot-ask'],
        allow: ['decAllow', 'dp-dot-allow'],
        fallback: ['decFallback', 'dp-dot-fallback'],
        'engine-error': ['decEngineError', 'dp-dot-engine-error'],
      }
      function srcLabelOf(s) {
        if (s === 'none') return ''
        if (s === 'policy-never') return t('srcPolicyNever')
        if (s === 'global') return t('scopeGlobal')
        if (String(s).slice(0, 3) === 'ws:') {
          const w = workspaceItems.find((item) => String(item.id) === s.slice(3))
          return w ? w.title : s.slice(3, 11)
        }
        return String(s)
      }
      let testBanner = null
      if (testResult) {
        const dec = DEC_OF[testResult.outcome]
        testBanner = React.createElement('div', { className: 'dp-result dp-result-' + testResult.outcome },
          React.createElement('b', null, dec ? t(dec[0]) : t('testNone')),
          testResult.rule
            ? React.createElement('span', null, t('testHit', { raw: testResult.rule.raw, scope: srcLabelOf(testResult.rule.source) }))
            : null,
          React.createElement('span', { style: { marginLeft: 'auto', opacity: .85 } }, t('testMerged', { n: testResult.mergedCount })))
      }
      const testerCard = React.createElement('div', { className: 'dp-card' },
        React.createElement('div', { className: 'dp-card-head' },
          React.createElement('span', { className: 'dp-card-title' }, t('testerTitle') + ' · ' + scopeName),
          React.createElement('span', { className: 'dp-hint' }, t('testerHint')),
        ),
        React.createElement('div', { className: 'dp-bar' },
          React.createElement('input', { className: 'dp-input', value: testTool, style: { width: 120 }, onChange: (e) => setTestTool(e.target.value) }),
          React.createElement('input', { className: 'dp-input', value: testArg, style: { flex: 1, minWidth: 170 }, onChange: (e) => setTestArg(e.target.value) }),
          React.createElement('button', { className: 'dp-btn', onClick: runTest }, t('testerRun')),
        ),
        testBanner,
      )
      const logRows = log.map((entry) => {
        const dec = DEC_OF[entry.decision] || ['?', 'dp-dot-fallback']
        return React.createElement('div', { key: String(entry.seq), className: 'dp-logrow' },
          React.createElement('span', { className: 'dp-dot ' + dec[1] }),
          React.createElement('b', null, t(dec[0])),
          React.createElement('span', null, entry.tool),
          React.createElement('span', null, entry.arg),
          entry.ruleRaw ? React.createElement('span', null, '· ' + entry.ruleRaw) : null,
          entry.source !== 'none' ? React.createElement('span', null, '· ' + srcLabelOf(entry.source)) : null)
      })
      const logCard = React.createElement('div', { className: 'dp-card' },
        React.createElement('div', { className: 'dp-card-head' },
          React.createElement('span', { className: 'dp-card-title' }, t('logTitle')),
          React.createElement('button', { className: 'dp-btn-ghost dp-btn', style: { padding: '2px 8px', fontSize: 10 }, onClick: exportLogCsv }, t('exportLog')),
          React.createElement('span', { className: 'dp-hint' }, t('logHint')),
        ),
        React.createElement('div', { className: 'dp-log' },
          logRows.length > 0 ? logRows : React.createElement('div', { className: 'dp-empty' }, t('logEmpty'))),
      )

      const grantsCard = React.createElement('div', { className: 'dp-card' },
        React.createElement('div', { className: 'dp-card-head' },
          React.createElement('span', { className: 'dp-card-title' }, t('grantsTitle')),
        ),
        grants.length === 0
          ? React.createElement('div', { className: 'dp-empty' }, t('grantsEmpty'))
          : grants.map((g) => React.createElement('div', { key: g.sessionId + '|' + g.action + '|' + g.raw, className: 'dp-rule-row' },
            React.createElement('span', { className: 'dp-dot dp-dot-' + g.action }),
            React.createElement('span', { className: 'dp-rule-desc' }, g.raw),
            React.createElement('code', { className: 'dp-rule-raw' }, t('grantsSession') + ' ' + String(g.sessionId).slice(0, 10) + '…'),
            React.createElement('button', { className: 'dp-del', onClick: () => revokeGrant(g) }, t('grantsRevoke')),
          )),
      )

      // 失效 workspace 规则提示：只认"列表拿得到且确实不存在"的 id，避免 workspace 尚未加载时误报
      const orphanCard = orphanIds.length === 0 ? null : React.createElement('div', { className: 'dp-warn-card' },
        React.createElement('div', { className: 'dp-warn-title' }, '⚠ ' + t('orphansTitle')),
        React.createElement('div', { className: 'dp-hint' }, t('orphansHint', { ids: orphanIds.map((id) => String(id).slice(0, 8)).join(', ') })),
        React.createElement('div', { className: 'dp-bar' },
          React.createElement('span', { style: { flex: 1 } }),
          React.createElement('button', { className: 'dp-btn', onClick: cleanupOrphans }, t('orphansClean')),
        ),
      )

      const msgEl = msg ? React.createElement('div', { className: 'dp-ok' }, msg) : null
      const errEl = err ? React.createElement('div', { className: 'dp-error' }, err) : null
      const footnoteEl = React.createElement('div', { className: 'dp-footnote' }, t('footnote'))
      const engineToggle = React.createElement('button', {
        className: draft.enabled ? 'dp-switch dp-on' : 'dp-switch',
        'aria-label': t('engineAria'),
        onClick: () => update('enabled', !draft.enabled),
      })

      // 宽屏（主面板）：sticky 头部栏 + 两栏（左编辑 / 右诊断），把横向空间用起来
      if (props.wide) {
        return React.createElement('div', { className: 'dp-shell' },
          React.createElement('div', { className: 'dp-shellbar' },
            onBack ? React.createElement('button', { className: 'dp-shellback', onClick: onBack, title: t('backToChat'), 'aria-label': t('backToChat') }, '←') : null,
            React.createElement('span', { className: 'dp-shelltitle' }, '🛡 ' + t('panelTitle')),
            React.createElement('span', { style: { flex: 1 } }),
            React.createElement('span', { className: 'dp-hint' }, draft.enabled ? t('engineOn') : t('engineOff')),
            engineToggle,
          ),
          React.createElement('div', { className: 'dp-shellbody' },
            React.createElement('div', { className: 'dp-col' },
              React.createElement('p', { className: 'dp-lede' }, t('subtitle')),
              scopeCard,
              orphanCard,
              quickGrid,
              editor,
              dirtyBar,
              msgEl,
              errEl,
              panels,
            ),
            React.createElement('div', { className: 'dp-col dp-col-side' },
              effectiveCard,
              testerCard,
              logCard,
              grantsCard,
              footnoteEl,
            ),
          ),
        )
      }

      return React.createElement('div', { className: 'dp-page' },
        head,
        scopeCard,
        orphanCard,
        quickGrid,
        editor,
        dirtyBar,
        msgEl,
        errEl,
        panels,
        effectiveCard,
        testerCard,
        logCard,
        grantsCard,
        footnoteEl,
      )
    }

    // 主面板版本：从徽章"打开配置"跳过来的全页视图（main slot，键控面板）
    function PermissionsMainPanel(props) {
      const translator = props.translator
      const close = () => {
        // 惰性解析：layout 服务可能在 apply 之后才挂上，不能在 apply 时缓存结论
        const layout = typeof props.getLayout === 'function' ? props.getLayout() : undefined
        if (layout !== undefined && typeof layout.selectPanel === 'function') {
          try { layout.selectPanel(null); return } catch (e) { /* 回退：显式回对话 */ }
          try { layout.selectPanel('conversation'); return } catch (e) { /* ignore */ }
        }
      }
      return React.createElement(PermissionsSettingsPage, { translator, onBack: close, wide: true })
    }

    // 0.3.x 槽位标准 props 提供 useDocumentPortal：拿到一个绑定到 document.body 的 Portal 组件
    // （display:contents 包一层，并继承源的 data-plugin 作用域）。浮层挂到 body 后不再受祖先的
    // overflow 裁剪或层叠上下文影响。0.2.x 及更早没有这个 prop —— 调用方退回原地绝对定位。
    function BadgePopoverPortal(props) {
      const Portal = props.useDocumentPortal()
      const wrapRef = props.wrapRef
      const popRef = props.popRef
      // 与原地路径同一套策略：上方不够就向下，按可用空间限高，内部滚动
      const compute = () => {
        const wrap = wrapRef.current
        if (wrap === null) return null
        const rect = wrap.getBoundingClientRect()
        const pop = popRef.current
        const wanted = Math.min(pop === null ? 300 : pop.scrollHeight, 460)
        const spaceAbove = rect.top - 12
        const spaceBelow = window.innerHeight - rect.bottom - 12
        let below = false
        if (spaceAbove < wanted && spaceBelow > spaceAbove) below = true
        const room = below ? spaceBelow : spaceAbove
        const maxHeight = Math.max(140, Math.min(room, 460))
        const right = Math.max(8, Math.round(window.innerWidth - rect.right))
        return below
          ? { top: Math.round(rect.bottom + 8), right, maxHeight }
          : { bottom: Math.round(window.innerHeight - rect.top + 8), right, maxHeight }
      }
      // 首帧就用量到的位置，避免先闪一下再跳位
      const [pos, setPos] = React.useState(compute)
      React.useEffect(() => {
        const place = () => {
          const next = compute()
          if (next === null) return
          setPos((prev) => (prev !== null && prev.top === next.top && prev.bottom === next.bottom
            && prev.right === next.right && prev.maxHeight === next.maxHeight ? prev : next))
        }
        place()
        window.addEventListener('resize', place)
        window.addEventListener('scroll', place, true)
        return () => {
          window.removeEventListener('resize', place)
          window.removeEventListener('scroll', place, true)
        }
      }, [props.revision])
      const style = pos === null
        ? { position: 'fixed', right: 8, bottom: 8, maxHeight: 420 }
        : Object.assign(
          { position: 'fixed', right: pos.right, maxHeight: pos.maxHeight },
          pos.top !== undefined ? { top: pos.top } : { bottom: pos.bottom },
        )
      return React.createElement(Portal, null,
        React.createElement('div', { ref: popRef, className: 'dp-popover dp-popover-portal', style }, props.children))
    }

    // 会话输入区徽章：显示规则数/引擎状态；点击展开详情浮层（自足，不依赖 shell 内部）
    function PermissionsBadge(props) {
      const translator = props.translator
      const t = translator.t
      const [info, setInfo] = React.useState(null)
      const [hits, setHits] = React.useState([])
      const [recent, setRecent] = React.useState([])
      const [pendingAsks, setPendingAsks] = React.useState([])
      const [open, setOpen] = React.useState(false)
      const [configErr, setConfigErr] = React.useState('')
      const [toggling, setToggling] = React.useState(false)
      // 浮层里的快捷开关：直接写规则状态，保存即生效（与设置页开关等价）
      const toggleEngine = () => {
        if (info === null || toggling) return
        setToggling(true)
        const next = Object.assign({}, info, { enabled: !info.enabled })
        fetch('/api/dperm/rules', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(next),
        })
          .then((r) => r.json())
          .then((j) => {
            setToggling(false)
            if (j && j.ok) {
              setInfo(j.value)
              try { window.dispatchEvent(new CustomEvent('dsh-permissions-changed')) } catch (e) { /* ignore */ }
            }
          })
          .catch(() => setToggling(false))
      }
      // 按钮始终显示：layout 服务在点击时惰性解析（apply 阶段它可能还没挂上）
      const openConfig = () => {
        setConfigErr('')
        const layout = typeof props.getLayout === 'function' ? props.getLayout() : undefined
        if (layout === undefined || typeof layout.selectPanel !== 'function') {
          setConfigErr(t('openConfigFail', { msg: 'layout service unavailable' }))
          return
        }
        try {
          layout.selectPanel('dsh-permissions')
          setOpen(false)
        } catch (e) {
          setConfigErr(t('openConfigFail', { msg: e instanceof Error ? e.message : String(e) }))
        }
      }
      React.useEffect(() => {
        let alive = true
        const load = () => {
          if (document.hidden) return
          fetch('/api/dperm/rules')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setInfo(j.value) })
            .catch(() => {})
          fetch('/api/dperm/stats')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setHits(j.hits) })
            .catch(() => {})
          fetch('/api/dperm/log?limit=6')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setRecent(j.entries) })
            .catch(() => {})
        }
        const loadAsks = () => {
          if (document.hidden) return
          fetch('/api/dperm/ask')
            .then((r) => r.json())
            .then((j) => { if (alive && j && j.ok) setPendingAsks(j.pending) })
            .catch(() => {})
        }
        load()
        loadAsks()
        const onRules = () => { load(); loadAsks() }
        // 切回前台立刻补一次，别等下一个周期
        const onVisible = () => { if (!document.hidden) { load(); loadAsks() } }
        window.addEventListener('dsh-permissions-changed', onRules)
        document.addEventListener('visibilitychange', onVisible)
        const timer = setInterval(load, 5000)
        // 待确认项需要相对灵敏；3s 已足够（原来 1.5s 空闲时也照打）
        const askTimer = setInterval(loadAsks, 3000)
        return () => {
          alive = false
          window.removeEventListener('dsh-permissions-changed', onRules)
          document.removeEventListener('visibilitychange', onVisible)
          clearInterval(timer)
          clearInterval(askTimer)
        }
      }, [])
      React.useEffect(() => {
        if (pendingAsks.length > 0) setOpen(true)
      }, [pendingAsks.length > 0])
      React.useEffect(() => {
        if (!open) return undefined
        const close = (e) => {
          const tgt = e.target
          if (tgt === null || tgt === undefined || typeof tgt.closest !== 'function') return
          // portal 后浮层的 DOM 不在 .dp-badge-wrap 里，必须单独认它，否则点浮层自己也会被关掉
          if (tgt.closest('.dp-badge-wrap') !== null || tgt.closest('.dp-popover') !== null) return
          setOpen(false)
        }
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
        document.addEventListener('click', close)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('click', close)
          document.removeEventListener('keydown', onKey)
        }
      }, [open])
      // 0.3.x 起用官方 useDocumentPortal；老版本没有该标准 prop → 退回原地绝对定位
      const portalAvailable = typeof props.useDocumentPortal === 'function'
      // 自适应定位（仅原地路径使用）：上方空间不够就向下展开，并按可用空间限高。
      const wrapRef = React.useRef(null)
      const popRef = React.useRef(null)
      const [placement, setPlacement] = React.useState({ below: false, maxHeight: 420 })
      const openKey = open ? 'open' : 'closed'
      React.useEffect(() => {
        if (!open || portalAvailable) {
          setPlacement({ below: false, maxHeight: 420 })
          return undefined
        }
        const place = () => {
          const wrap = wrapRef.current
          const pop = popRef.current
          if (wrap === null || pop === null) return
          const rect = wrap.getBoundingClientRect()
          const contentHeight = pop.scrollHeight
          const spaceAbove = rect.top - 12
          const spaceBelow = window.innerHeight - rect.bottom - 12
          const wanted = Math.min(contentHeight, 460)
          let below = false
          if (spaceAbove < wanted && spaceBelow > spaceAbove) below = true
          const room = below ? spaceBelow : spaceAbove
          const maxHeight = Math.max(140, Math.min(room, 460))
          // 值不变时返回同一对象，避免滚动/resize 触发无谓重渲染
          setPlacement((prev) => (prev.below === below && prev.maxHeight === maxHeight ? prev : { below, maxHeight }))
        }
        place()
        window.addEventListener('resize', place)
        window.addEventListener('scroll', place, true)
        return () => {
          window.removeEventListener('resize', place)
          window.removeEventListener('scroll', place, true)
        }
      }, [openKey, pendingAsks.length, recent.length])
      if (info === null) return null
      const count = info.enabled
        ? (info.hard || []).length + (info.deny || []).length + (info.ask || []).length + (info.allow || []).length
        : -1
      const blocked = hits.reduce((n, h) => (h.action === 'hard' || h.action === 'deny') ? n + h.count : n, 0)
      const hasAsks = pendingAsks.length > 0
      const answer = (callId, choice) => {
        setPendingAsks((prev) => prev.filter((p) => p.callId !== callId))
        fetch('/api/dperm/ask/answer', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ callId, choice }),
        }).catch(() => {})
      }
      const DEC_OF = {
        hard: ['decHard', 'dp-dot-hard'],
        deny: ['decDeny', 'dp-dot-deny'],
        ask: ['decAsk', 'dp-dot-ask'],
        allow: ['decAllow', 'dp-dot-allow'],
        fallback: ['decFallback', 'dp-dot-fallback'],
        'engine-error': ['decEngineError', 'dp-dot-engine-error'],
      }
      const recentRows = recent.filter((e) => e.decision !== 'engine-error').slice(0, 4)
      // 浮层内容（不含定位）：原地与门户两条路径共用同一份
      const popoverContent = [
        hasAsks ? [
          React.createElement('div', { key: 'askh', className: 'dp-popover-row', style: { color: 'var(--dsw-alias-state-warn-primary)', fontWeight: 600 } }, '⚠ ' + t('askTitle')),
          ...pendingAsks.map((p) => React.createElement('div', { key: p.callId, className: 'dp-popover-row', style: { flexWrap: 'wrap', borderTop: '.5px solid var(--dsw-alias-border-l2)', paddingTop: 4 } },
            React.createElement('b', { style: { flex: 'none' } }, p.toolName),
            React.createElement('div', { className: 'dp-popover-row', style: { flex: '1 1 100%', gap: 4 } },
              React.createElement('button', { className: 'dp-btn', style: { padding: '3px 8px', fontSize: 10 }, onClick: () => answer(p.callId, 'once') }, t('askOnce')),
              React.createElement('button', { className: 'dp-btn', style: { padding: '3px 8px', fontSize: 10 }, onClick: () => answer(p.callId, 'always') }, t('askAlways')),
              React.createElement('button', { className: 'dp-btn-ghost dp-btn', style: { padding: '3px 8px', fontSize: 10 }, onClick: () => answer(p.callId, 'deny') }, t('askDeny')))),
          ),
        ] : null,
        React.createElement('div', { className: 'dp-popover-row' },
          React.createElement('b', null, '🛡 ' + t('navTitle')),
          React.createElement('span', { style: { marginLeft: 'auto', opacity: .7 } },
            info.enabled ? (blocked > 0 ? t('badgeBlocked', { n: blocked }) : 'ON') : 'OFF')),
        info.enabled && recentRows.length > 0 ? [
          React.createElement('div', { key: 'rh', className: 'dp-popover-row', style: { opacity: .6 } }, t('badgeRecent')),
          ...recentRows.map((e) => {
            const dec = DEC_OF[e.decision] || ['?', 'dp-dot-fallback']
            const short = e.arg.length > 26 ? e.arg.slice(0, 26) + '…' : e.arg
            return React.createElement('div', { key: e.seq, className: 'dp-popover-row', title: e.tool + ' ' + e.arg },
              React.createElement('span', { className: 'dp-dot ' + dec[1], style: { flex: 'none' } }),
              React.createElement('b', { style: { flex: 'none' } }, t(dec[0])),
              React.createElement('span', { style: { opacity: .6, overflow: 'hidden', textOverflow: 'ellipsis', flex: '1 1 0', minWidth: 0 } }, short))
          }),
        ] : null,
        React.createElement('div', { className: 'dp-popover-row', style: { borderTop: '.5px solid var(--dsw-alias-border-l2)', paddingTop: 8, marginTop: 2, gap: 8 } },
          React.createElement('span', { className: 'dp-hint', style: { flex: 'none' } }, t('engineShort')),
          React.createElement('button', {
            className: info !== null && info.enabled ? 'dp-switch dp-on' : 'dp-switch',
            'aria-label': t('engineAria'),
            disabled: info === null || toggling,
            style: toggling ? { opacity: .5, cursor: 'default' } : undefined,
            onClick: toggleEngine,
          }),
          React.createElement('span', { style: { flex: 1 } }),
          React.createElement('button', {
            className: 'dp-btn',
            style: { padding: '5px 12px', fontSize: 12 },
            onClick: openConfig,
          }, '⚙ ' + t('openConfig')),
        ),
        configErr ? React.createElement('div', { className: 'dp-error', style: { fontSize: 10 } }, configErr) : null,
      ]

      return React.createElement('div', { className: 'dp-badge-wrap', ref: wrapRef },
        React.createElement('div', {
          className: hasAsks ? 'dp-badge dp-badge-ask' : (info.enabled ? 'dp-badge' : 'dp-badge dp-badge-off'),
          title: hasAsks ? t('askTitle') : (info.enabled ? t('badgeOn', { n: count }) : t('badgeOff')),
          onClick: () => setOpen(!open),
        }, hasAsks ? ('⚠ ' + t('askTitle').replace('⚠ ', '')) : (info.enabled ? ('🛡 ' + count + (blocked > 0 ? ' · ⛔' + blocked : '')) : '🛡 OFF')),
        open ? (portalAvailable
          ? React.createElement(BadgePopoverPortal, {
            useDocumentPortal: props.useDocumentPortal,
            wrapRef,
            popRef,
            revision: pendingAsks.length + ':' + recent.length,
          }, popoverContent)
          : React.createElement('div', {
            className: placement.below ? 'dp-popover dp-pop-below' : 'dp-popover',
            ref: popRef,
            style: { maxHeight: placement.maxHeight },
          }, popoverContent)) : null)
    }

    const inject = []
    function apply(ctx) {
      const slots = ctx.get('slots')
      if (slots === undefined) return
      const translator = makeTranslator(ctx)
      // layout 服务可能在 apply 阶段尚未挂上（同类时序问题在 0.1.7 的 webServer 上踩过），
      // 因此只捕获"如何取"，不缓存"取到了什么"。
      const getLayout = () => ctx.get('layout')
      const styleTag = document.createElement('style')
      styleTag.textContent = CSS
      styleTag.dataset.plugin = 'dsh-permissions'
      ctx.effect(() => {
        document.head.appendChild(styleTag)
        return () => styleTag.remove()
      }, 'dsh-permissions-client: styles')
      slots.inject('settings.section', () => slots.register(
        { name: 'settings.section', id: 'dsh-permissions', order: 30, label: () => translator.t('navTitle') },
        (props) => React.createElement(PermissionsSettingsPage, Object.assign({}, props, { translator })),
      ))
      // 键控主面板：给徽章的"打开配置"提供一个真正的目的地。
      // 设置弹窗的开关由 shell 私有持有（settings.launcher 是单占位且已被官方占用），
      // 所以这里走官方的 main 面板机制 + layout.selectPanel 导航。
      slots.inject('main', () => slots.register(
        { name: 'main', key: 'dsh-permissions' },
        () => React.createElement(PermissionsMainPanel, { translator, getLayout }),
      ))
      slots.inject('conversation.input.right', () => slots.register(
        { name: 'conversation.input.right', id: 'dsh-permissions-badge', order: 40 },
        (slotProps) => React.createElement(PermissionsBadge, Object.assign({}, slotProps, { translator, getLayout })),
      ))
    }
    exports.apply = apply
    exports.inject = inject
    return module.exports
  },
})

# 访客统计（GoatCounter）Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在静态主页上加载 GoatCounter 统计脚本，让站长在私人后台查看访问量和访客地区。

**Architecture:** 站点代码放在 `app/content.ts` 的新导出 `analytics` 里；`app/layout.tsx` 在代码非空时渲染 GoatCounter 官方 `<script>`，为空则不渲染。无后端、无新依赖。

**Tech Stack:** vinext（Next.js 兼容）静态导出、React 19、GitHub Pages。

**Spec:** `docs/superpowers/specs/2026-12-03-visitor-analytics-design.md`

## Global Constraints

- 站点代码：`robotmonkeybutler`（计数地址 `https://robotmonkeybutler.goatcounter.com/count`）。
- 脚本：`<script data-goatcounter="https://<code>.goatcounter.com/count" async src="//gc.zgo.at/count.js">`。
- 页面外观不变；不加新依赖；不加 cookie 弹窗。

## Review Focus

- 代码为空字符串或只有空格 → 不输出任何 GoatCounter 脚本（模板可复用）。Task 1 Step 4 验证。
- 静态导出后脚本必须真的出现在 `dist/client/index.html` 中（不是只在客户端渲染）。Task 1 Step 3 验证。
- 脚本必须是 `async`，不阻塞首屏。Task 1 Step 3 验证。

---

### Task 1: 加载 GoatCounter 脚本

**Files:**
- Modify: `app/content.ts`（在 `profile` 导出之后新增 `analytics` 导出）
- Modify: `app/layout.tsx`（`<head>` 内）

**Interfaces:**
- Produces: `export const analytics = { goatcounterCode: string }`，附中文注释说明用途、留空即关闭、后台地址。

- [ ] **Step 1: 在 `app/content.ts` 新增 `analytics` 导出，`goatcounterCode: 'robotmonkeybutler'`**

- [ ] **Step 2: 在 `app/layout.tsx` 的 `<head>` 中，当 `analytics.goatcounterCode.trim()` 非空时渲染上面 Global Constraints 中的脚本**

- [ ] **Step 3: 构建并检查输出**

Run: `npm run build:pages && grep -o '<script[^>]*goatcounter[^>]*>' dist/client/index.html`
Expected: 构建成功；输出恰好一个含 `data-goatcounter="https://robotmonkeybutler.goatcounter.com/count"`、`async`、`src="//gc.zgo.at/count.js"` 的 script 标签。

- [ ] **Step 4: 验证留空时不输出脚本**

临时把 `goatcounterCode` 改为 `''`，重跑 Step 3 的命令。
Expected: 构建成功；grep 无输出。然后改回 `'robotmonkeybutler'` 并重新构建。

- [ ] **Step 5: Lint**

Run: `npm run lint`
Expected: 无新增报错。

- [ ] **Step 6: Commit**

```bash
git add app/content.ts app/layout.tsx docs/superpowers
git commit -m "Add GoatCounter visitor analytics"
```

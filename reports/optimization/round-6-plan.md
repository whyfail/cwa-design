# 第六轮升级方案（0.1.0-alpha.5 → 0.1.0-alpha.6）

日期：2026-10-26 · 前置：第五轮（Progress，31 组件）验收通过后启动。

## 优化方向

**导航类组件补全：新增 Pagination（分页）组件。**

现状依据：

- 现有 31 个组件中导航类只有 Tabs；数据列表、表格、搜索结果的翻页是高频界面任务，目前只能用 Button/IconButton 手工拼装，缺乏统一的分页语义（当前页、禁用边界、省略号）。
- Apple HIG 将分页控件视为标准导航部件；结合本库玻璃语言，胶囊分页条是浮动功能层的典型用例。
- 小版本特性：新增公共组件，交付管线成熟。

## 开发方案

### 1. 新组件 `Pagination`（packages/react/src/pagination/）

```tsx
export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** 当前页（1 起始）。非受控时为初始页。 */
  page?: number;
  /** 受控当前页。 */
  onPageChange?: (page: number) => void;
  /** 总页数，≥1。 */
  pageCount: number;
  /** 页码省略号两侧保留的页数，默认 1。 */
  siblingCount?: number;
  /** 可访问名称，默认"分页"。 */
  label?: string;
}
```

行为与无障碍：

- `role="navigation"`（`<nav>` 元素）+ `aria-label`；当前页按钮 `aria-current="page"`。
- 上一页/下一页在边界禁用并保留可聚焦语义（`disabled` 原生按钮）。
- 页码窗口：首尾页始终保留，超出窗口显示省略号（非交互元素，`aria-hidden` 视觉省略号）。
- 页码文案使用 `aria-label="第 N 页"`；键盘遵循原生按钮 Tab 语义，不发明键盘协议。
- pointer-down 立即反馈（沿用控件按压配方）；只动画 transform/opacity。
- 材质策略：`inherit-parent-surface`（分页条不自带玻璃；浮层用法由 Surface 承担）。
- 受控/非受控并存：`page` 缺省为非受控内部状态；传入 `page` 时为受控。

交付物：`pagination.tsx` / `pagination.css` / `pagination.meta.ts` / `pagination.test.tsx` / stories（navigation.stories）/ 示例 `pagination-basic.tsx` / catalog 条目（导航分类）/ styles.css 与 generate-metas.ts 注册 / index.ts 导出。

### 2. 组件数量锚点 31 → 32

同第五轮清单：build-manifest.ts、manifest.test.ts（32 组件 / 34 示例）、verify-docs-browser.mjs、check-release-gate-config.mjs、verify-static-site.py、generate-metas.ts（两处断言 + 注释）、home.tsx、articles.tsx（含 changelog 增补第六轮条目）。

### 3. 版本升级 alpha.5 → alpha.6

1. 冻结 alpha.5：`dist/manifest/react/0.1.0-alpha.5/` → `snapshots/react/0.1.0-alpha.5/`；`skills/cwa-design/versions/react/0.1.0-alpha.5/SKILL.md` 固化当前主文档。
2. 五包版本号 + tokens.json `libraryVersion` → 0.1.0-alpha.6。
3. EXPECTED_HISTORICAL 与 FROZEN_MAIN_SKILL_SHA256 增补 alpha.5 锚点。
4. registry 包重建 + `registry:build` 重新生成（tokens 先行重建）。
5. README「当前候选」、官网 changelog 文案同步（32 个组件）。

### 4. 验收门禁

`pnpm verify` 全绿（54→55 路由、docs harness、对比度矩阵、响应式、tarball 消费者），阈值不降。

### 边界

- 不提交、不推送、不发布 npm。
- 不改动既有 31 组件行为；Progress 保持第五轮交付形态。

# 第七轮升级方案（0.1.0-alpha.6 → 0.1.0-alpha.7）

日期：2026-10-26 · 前置：第六轮（Pagination，32 组件）验收通过后启动。

## 优化方向

**数据展示组件补全：新增 AvatarGroup（头像组）组件。**

现状依据：

- 协作、账户、评论列表等场景普遍需要"头像 + 溢出数量"的组合展示；目前只有单个 Avatar，调用方需自行处理重叠与溢出计数。
- account-panel 等 recipe 与真实业务界面（群组成员、协作者栏）是现成落点；Apple 风格的重叠头像列是常见视觉语言。
- 小版本特性：新增公共组件，复用既有 Avatar 与 Token，交付管线成熟。

## 开发方案

### 1. 新组件 `AvatarGroup`（packages/react/src/avatar-group/）

```tsx
export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** 最多直显的头像数，默认 3；超出部分合并为溢出指示。 */
  max?: number;
  /** 溢出指示的可访问名称模板；{count} 会被替换为剩余人数。 */
  overflowLabel?: string;
}
```

- 子元素为 `Avatar` 列表（React.Children 遍历，前 max 个直显，其余进入 `+N` 溢出指示）。
- 视觉：负 margin 重叠 + 实色描边分隔（描边色用 surface Token，避免玻璃底上糊边）；尺寸跟随 Avatar 现有尺寸体系。
- 无障碍：容器 `role="group"`；溢出指示提供可访问名称（默认"还有 {count} 位成员"），不只是视觉 `+N`；组内头像各自的名称语义保持不变。
- 材质策略 `inherit-parent-surface`；不创建玻璃、不动画布局（出现/消失由调用方控制）。
- `max` 钳制到 ≥1；子元素中非 Avatar 节点原样保留不计数。

交付物：`avatar-group.tsx` / `avatar-group.css` / `avatar-group.meta.ts` / `avatar-group.test.tsx` / stories（foundations.stories）/ 示例 `avatar-group-basic.tsx` / catalog 条目（数据展示分类）/ styles.css 与 generate-metas.ts 注册 / index.ts 导出。

### 2. 组件数量锚点 32 → 33

同前两轮清单：build-manifest.ts、manifest.test.ts（33 组件 / 35 示例）、verify-docs-browser.mjs、check-release-gate-config.mjs、verify-static-site.py、site-data.mjs、generate-metas.ts（两处断言 + 注释）、public-api.test.ts（rootComponents + 计数）、mcp-client-test.mjs、home.tsx、articles.tsx（含 changelog 增补第七轮条目）。

### 3. 版本升级 alpha.6 → alpha.7

1. 冻结 alpha.6（dist → snapshots + SKILL.md 固化，先于源码变更）。
2. 五包版本号 + tokens.json `libraryVersion` → 0.1.0-alpha.7。
3. EXPECTED_HISTORICAL 与 FROZEN_MAIN_SKILL_SHA256 增补 alpha.6 锚点。
4. tokens/registry 重建 + `registry:build` 重新生成。
5. README「当前候选」、官网 changelog 文案同步（33 个组件）。

### 4. 验收门禁

`pnpm verify` 全绿（56 路由、docs harness、对比度矩阵、响应式、tarball 消费者），阈值不降。

### 边界

- 不提交、不推送、不发布 npm。
- 不改动既有组件行为；三轮累计仅新增 Progress / Pagination / AvatarGroup 三个公共组件。

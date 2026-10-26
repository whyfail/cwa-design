# 第五轮升级方案（0.1.0-alpha.4 → 0.1.0-alpha.5）

日期：2026-10-26 · 基线：`pnpm verify` 全绿（48/48 docs 场景、96 对比度场景 824 采样、70 响应式状态、tarball 消费者通过）

## 优化方向

**反馈类组件补全：新增 Progress（确定性进度指示）组件。**

现状依据：

- 现有 30 个公共组件中，进度反馈只有 Spinner（不确定进度）和 Skeleton（内容占位），缺少确定性进度指示。
- 下载、上传、安装、导入等长任务场景需要可量化的进度；Apple HIG 将 Progress Views 列为基础控件。
- 作为小版本特性，新增一个公共组件是最直接的版本功能增量，且交付管线（meta → manifest → 官网 → Skill 引用）已有 30 个先例可循。

## 开发方案

### 1. 新组件 `Progress`（packages/react/src/progress/）

```tsx
export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** 进度值 0..max；缺省为不确定进度（indeterminate）。 */
  value?: number;
  /** 进度上限，默认 100。 */
  max?: number;
  /** 可访问名称；缺省不播报（装饰性用法）。 */
  label?: string;
  /** 显示可见百分比文本（仅确定性进度）。 */
  showValueLabel?: boolean;
  /** 条高：sm（细）/ md（标准）。 */
  size?: "sm" | "md";
}
```

行为与无障碍：

- 确定性：`role="progressbar"` + `aria-valuemin/max/now`；`value` 越界钳制到 `[0, max]`。
- 不确定（`value` 缺省）：省略 `aria-valuenow`，`data-indeterminate` 标记 + 往返动画。
- 填充用 `transform: scaleX()` 动画（遵守"只动画 transform/opacity"），`prefers-reduced-motion` 降低不确定动画速度（与 Spinner 同策略）。
- `prefers-contrast: more` 加强轨道边界；材质策略 `inherit-parent-surface`（进度条不创建玻璃）。
- 类名前缀 `cwa-design-progress-*`；样式全部使用公共 Token。

交付物：`progress.tsx` / `progress.css` / `progress.meta.ts` / `progress.test.tsx` / stories（action-feedback）/ 示例 `progress-basic.tsx` / catalog 条目 / styles.css 与 generate-metas.ts 注册 / index.ts 导出。

### 2. 组件数量锚点 30 → 31

- `packages/registry/scripts/build-manifest.ts`（唯一组件数断言）
- `packages/registry/test/manifest.test.ts`（30 组件 / 33 示例）
- `scripts/verify-docs-browser.mjs`、`scripts/check-release-gate-config.mjs`
- `apps/docs/src/pages/home.tsx`、`apps/docs/src/pages/articles.tsx`（3 处文案）

### 3. 版本升级 alpha.4 → alpha.5

1. 冻结 alpha.4：`packages/registry/dist/manifest/react/0.1.0-alpha.4/` → `packages/registry/snapshots/react/0.1.0-alpha.4/`；新建 `skills/cwa-design/versions/react/0.1.0-alpha.4/SKILL.md`（等于发布 commit f450b93 的主文档）。
2. 五个发布包（react/registry/tokens/mcp/cli）版本号 → 0.1.0-alpha.5；`packages/tokens/src/tokens.json` 的 `libraryVersion` 同步。
3. `historical-snapshots.test.ts` 增补 alpha.4 锚点（digest + 示例数）；`skill.test.ts` 的 FROZEN_MAIN_SKILL_SHA256 增补 alpha.4。
4. `registry:build` 重新生成当前版本 manifest 与 Skill 引用。
5. README「当前候选」与官网 changelog 文案同步（31 个组件）。

### 4. 验收门禁（升级测试）

`pnpm verify` 全绿：build、typecheck、全部单测、typed lint、biome 格式、静态站点检查（54 路由）、docs harness（浏览器 axe）、对比度矩阵、响应式几何、tarball 真实消费者。不降低任何阈值；失败先修根因。

### 边界

- 不提交、不推送、不发布 npm（遵循仓库 AGENTS.md）。
- 不改动既有 30 组件行为与 Token 数值。

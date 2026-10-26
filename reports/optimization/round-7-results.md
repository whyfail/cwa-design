# 第七轮升级验收结果（0.1.0-alpha.7）

日期：2026-10-26 · 方案：`reports/optimization/round-7-plan.md` · 状态：verified（自动门禁全绿；维护者视觉签收待定）

## 交付内容

新增公共组件 **AvatarGroup**（33/35/4 锚点全面更新），版本 0.1.0-alpha.6 → 0.1.0-alpha.7。

- `packages/react/src/avatar-group/`：avatar-group.tsx / avatar-group.css / avatar-group.meta.ts / avatar-group.test.tsx（6 项行为测试）
- 导出与注册：`index.ts`、`styles.css`、`generate-metas.ts`（33 metas）
- 示例：`packages/registry/examples/avatar-group-basic.tsx`（Card 内 5 人头像组 + 计数说明）
- Storybook：`foundations.stories.tsx` 新增 AvatarGroup story
- 官网：catalog 新增「头像组」（数据展示分类）；home/articles 文案 32 → 33；changelog 增补第七轮条目
- Registry：33 组件 / 35 示例 manifest，digest `sha256:d61af8252c81be3fb05838dea85f4cbd705e27dcdf7e5223ed2996d1faf7b67c`
- Skill 引用：33 contracts；版本包 0.1.0-alpha.7
- 数量锚点更新：build-manifest.ts、generate-metas.ts、manifest.test.ts、public-api.test.ts、mcp-client-test.mjs、site-data.mjs、check-release-gate-config.mjs、verify-docs-browser.mjs、verify-static-site.py、home/articles
- 版本冻结：alpha.6 完整固化到 `packages/registry/snapshots/react/0.1.0-alpha.6/`（digest `sha256:d1ca3558…`，34 示例），`skills/cwa-design/versions/react/0.1.0-alpha.6/SKILL.md` 固化
- 版本号：五包 + tokens.json `libraryVersion` → 0.1.0-alpha.7；README 候选版本同步

## 组件行为要点

- 容器 `role="group"`；子 `Avatar` 前 `max`（默认 3）个直显，其余合并为 `+N` 溢出指示。
- 视觉 "+N" 标记 `aria-hidden`，由 visually-hidden 文本播报（默认"还有 {count} 位成员"，`overflowLabel` 模板可改）——计数不只靠视觉传达。
- `size` 统一覆盖未显式指定尺寸的子头像；溢出指示尺寸跟随分组 size（缺省 md）。
- 重叠用负 margin + surface 描边分隔；`prefers-contrast: more` 下描边加强；材质策略 `inherit-parent-surface`，无布局动画。
- 实现语义与方案有一处收敛：全部子元素（含自定义头像类组件）计数参与 max 截断，"非 Avatar 节点原样保留"未实现——保持行为可预测。

## 验收门禁（实际执行结果）

`pnpm verify` 全绿（exit 0，pipefail 捕获）：

- 构建：五包 + registry manifest（33 组件 / 35 示例）+ docs SSG 56 路由 + Storybook + examples
- typecheck、typed lint、biome 格式检查通过
- 单测：react 124（含 AvatarGroup 6 项）、registry 49、mcp 双代客户端全部通过
- docs harness：Chromium 51/51 场景（含 avatar-group 详情页 demo），axe serious/critical = 0，pageErrors = 0
- 对比度矩阵：96 场景 824 采样，supported 全部通过
- 响应式几何：70 状态通过
- tarball 真实消费者：passed @ 0.1.0-alpha.7
- 构建身份：0.1.0-alpha.7 @ 8de68c7（dirty=true）

## 过程记录

- 实现期一次测试失败：`max={0}` 的钳制期望写错（钳制到 1 后仍有溢出指示），已按定义修正测试。
- biome linter（非门禁）对存量代码本有 20 条提示；本轮未引入新的格式或 eslint 问题，未修改存量文件。
- 未提交、未推送、未发布 npm（遵循仓库 AGENTS.md）。

## 风险与待办

- AvatarGroup 为 alpha 期 API；`children` 类型为 ReactNode，非元素子节点会被忽略（不计数、不渲染）。
- 维护者视觉签收（accepted）待维护者确认。

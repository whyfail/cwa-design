import type { ComponentSourceRecord } from "@cwa-design/registry";

// Own props and inherited TS types; release version is added from package.json by Registry.
export const progressMeta = {
  schemaVersion: "1.1.0",
  framework: "react",
  id: "progress",
  name: "Progress",
  description: "确定性进度条；value 缺省为不确定进度，label 控制可访问名称。",
  typeName: "ProgressProps",
  sourceTypePath: "packages/react/src/progress/progress.tsx#ProgressProps",
  status: "stable-in-alpha",
  package: "@cwa-design/react",
  exports: ["Progress"],
  importPath: "@cwa-design/react",
  stylePath: "@cwa-design/react/styles.css",
  props: {
    value: {
      type: "number",
    },
    max: {
      type: "number",
      default: 100,
    },
    label: {
      type: "string",
    },
    showValueLabel: {
      type: "boolean",
      default: false,
    },
    size: {
      type: "enum",
      values: ["sm", "md"],
      default: "md",
    },
  },
  extends: ["React.HTMLAttributes<HTMLDivElement>"],
  materialPolicy: "inherit-parent-surface",
  materialNotes: "仅进度图形，不创建玻璃；填充只动画 transform，尊重 reduced-motion。",
  a11y: ["progressbar-semantics", "label-or-decorative", "reduced-motion", "contrast-more"],
  examples: ["progress-basic"],
  runtimeDependencies: [],
  deprecated: false,
} satisfies ComponentSourceRecord;

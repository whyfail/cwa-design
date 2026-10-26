import type { ComponentSourceRecord } from "@cwa-design/registry";

// Own props and inherited TS types; release version is added from package.json by Registry.
export const paginationMeta = {
  schemaVersion: "1.1.0",
  framework: "react",
  id: "pagination",
  name: "Pagination",
  description: "分页导航：当前页 aria-current、首尾页保留与省略号，边界禁用翻页按钮。",
  typeName: "PaginationProps",
  sourceTypePath: "packages/react/src/pagination/pagination.tsx#PaginationProps",
  status: "stable-in-alpha",
  package: "@cwa-design/react",
  exports: ["Pagination"],
  importPath: "@cwa-design/react",
  stylePath: "@cwa-design/react/styles.css",
  props: {
    page: {
      type: "number",
    },
    onPageChange: {
      type: "function",
      summary: "页码变化回调；参数已钳制到 [1, pageCount]",
    },
    pageCount: {
      type: "number",
      required: true,
    },
    siblingCount: {
      type: "number",
      default: 1,
    },
    label: {
      type: "string",
    },
  },
  extends: ["React.HTMLAttributes<HTMLElement>"],
  materialPolicy: "inherit-parent-surface",
  materialNotes:
    "页面按钮使用 secondary 凸起配方，当前页 accent 实色；不创建玻璃，材质继承父表面。",
  a11y: ["navigation-landmark", "aria-current-page", "native-button-keyboard", "contrast-more"],
  examples: ["pagination-basic"],
  runtimeDependencies: [],
  deprecated: false,
} satisfies ComponentSourceRecord;

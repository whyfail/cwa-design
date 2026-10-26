import type { ComponentSourceRecord } from "@cwa-design/registry";

// Own props and inherited TS types; release version is added from package.json by Registry.
export const avatarGroupMeta = {
  schemaVersion: "1.1.0",
  framework: "react",
  id: "avatar-group",
  name: "AvatarGroup",
  description: "重叠头像列；超出的头像合并为 +N 溢出指示并播报剩余数量。",
  typeName: "AvatarGroupProps",
  sourceTypePath: "packages/react/src/avatar-group/avatar-group.tsx#AvatarGroupProps",
  status: "stable-in-alpha",
  package: "@cwa-design/react",
  exports: ["AvatarGroup"],
  importPath: "@cwa-design/react",
  stylePath: "@cwa-design/react/styles.css",
  props: {
    max: {
      type: "number",
      default: 3,
    },
    overflowLabel: {
      type: "string",
    },
    size: {
      type: "enum",
      values: ["sm", "md", "lg"],
    },
  },
  extends: ["React.HTMLAttributes<HTMLDivElement>"],
  materialPolicy: "inherit-parent-surface",
  materialNotes: "重叠分隔用 surface 描边实现，不创建玻璃；材质继承父表面。",
  a11y: ["group-role", "overflow-count-announced", "contrast-more"],
  examples: ["avatar-group-basic"],
  runtimeDependencies: [],
  deprecated: false,
} satisfies ComponentSourceRecord;

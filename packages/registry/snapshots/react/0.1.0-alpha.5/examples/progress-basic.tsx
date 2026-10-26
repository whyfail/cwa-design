// 应用入口引入 @cwa-design/react/styles.css，并将此示例置于 CwaProvider 内。
import { Progress, Stack, Text } from "@cwa-design/react";

export default function Example() {
  return (
    <Stack gap={3} style={{ width: "18rem" }}>
      <Stack gap={1}>
        <Progress value={65} label="下载进度" showValueLabel />
        <Text variant="caption">正在下载设计资源…</Text>
      </Stack>
      <Progress label="正在准备工作区" />
    </Stack>
  );
}

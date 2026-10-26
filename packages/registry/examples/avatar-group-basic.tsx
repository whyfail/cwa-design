// 应用入口引入 @cwa-design/react/styles.css，并将此示例置于 CwaProvider 内。
import { Avatar, AvatarGroup, Card, CardContent, CardTitle, Stack, Text } from "@cwa-design/react";

export default function Example() {
  return (
    <Card style={{ width: "20rem" }}>
      <CardTitle>项目成员</CardTitle>
      <CardContent>
        <Stack direction="row" gap={3} style={{ alignItems: "center" }}>
          <AvatarGroup aria-label="项目成员" size="sm">
            <Avatar fallback="李" />
            <Avatar fallback="王" />
            <Avatar fallback="陈" />
            <Avatar fallback="赵" />
            <Avatar fallback="钱" />
          </AvatarGroup>
          <Text variant="caption">5 位协作者正在编辑</Text>
        </Stack>
      </CardContent>
    </Card>
  );
}

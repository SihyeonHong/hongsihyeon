import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const MEMO_PATH = "/admin/miniapps/memo";

// 누르면 그 태그가 붙은 메모만 보여준다. tag가 없으면 전체 보기 (docs/PLANNING_MEMO.md 3.7).
export function TagLink({
  tag,
  active = false,
}: {
  tag?: string;
  active?: boolean;
}) {
  return (
    <Badge
      variant={active ? "default" : "tag"}
      render={
        <Link
          href={tag ? { pathname: MEMO_PATH, query: { tag } } : MEMO_PATH}
          aria-current={active ? "true" : undefined}
        />
      }
    >
      {tag ?? "전체"}
    </Badge>
  );
}

import { EditableMemoContent } from "@/components/memo/editable-memo-content";
import { Badge } from "@/components/ui/badge";
import type { memos } from "@/db/schema";

// 서버(배포 환경은 UTC)에서 렌더링되므로 시간대를 명시한다.
const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Seoul",
});

export function MemoCard({ memo }: { memo: typeof memos.$inferSelect }) {
  return (
    <article className="flex flex-col gap-3 rounded-sm bg-muted p-4">
      <EditableMemoContent id={memo.id} content={memo.content} />

      {memo.tags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {memo.tags.map((tag) => (
            <li key={tag} className="flex">
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        <span>
          생성{" "}
          <time dateTime={memo.createdAt.toISOString()}>
            {dateFormatter.format(memo.createdAt)}
          </time>
        </span>
        <span>
          수정{" "}
          <time dateTime={memo.updatedAt.toISOString()}>
            {dateFormatter.format(memo.updatedAt)}
          </time>
        </span>
      </div>
    </article>
  );
}

import { TagLink } from "@/components/memo/tag-link";
import { Badge } from "@/components/ui/badge";
import type { memos } from "@/db/schema";

// 서버(배포 환경은 UTC)에서 렌더링되므로 시간대를 명시한다.
const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Seoul",
});

// 메인 리스트와 휴지통 카드가 함께 쓰는 읽기 전용 내용.
export function MemoBody({
  memo,
  linkTags = false,
}: {
  memo: typeof memos.$inferSelect;
  // 태그를 누르면 메인 리스트를 그 태그로 거른다. 휴지통에서는 쓰지 않는다.
  linkTags?: boolean;
}) {
  return (
    <>
      {/* 글자 위에서만 텍스트 커서가 보이도록 인라인 요소에 지정한다. */}
      <p className="text-sm break-words whitespace-pre-wrap">
        <span className="cursor-text">{memo.content}</span>
      </p>

      {memo.tags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {memo.tags.map((tag) => (
            <li key={tag} className="flex">
              {linkTags ? (
                <TagLink tag={tag} />
              ) : (
                <Badge variant="tag" className="cursor-text">
                  {tag}
                </Badge>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        <span className="cursor-text">
          생성{" "}
          <time dateTime={memo.createdAt.toISOString()}>
            {dateFormatter.format(memo.createdAt)}
          </time>
        </span>
        <span className="cursor-text">
          수정{" "}
          <time dateTime={memo.updatedAt.toISOString()}>
            {dateFormatter.format(memo.updatedAt)}
          </time>
        </span>
        {memo.deletedAt && (
          <span className="cursor-text">
            삭제{" "}
            <time dateTime={memo.deletedAt.toISOString()}>
              {dateFormatter.format(memo.deletedAt)}
            </time>
          </span>
        )}
      </div>
    </>
  );
}

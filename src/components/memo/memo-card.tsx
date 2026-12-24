import { EditableMemoCard } from "@/components/memo/editable-memo-card";
import { MemoBody } from "@/components/memo/memo-body";
import type { memos } from "@/db/schema";

export function MemoCard({
  memo,
  knownTags,
}: {
  memo: typeof memos.$inferSelect;
  knownTags: string[];
}) {
  return (
    <EditableMemoCard
      id={memo.id}
      content={memo.content}
      tags={memo.tags}
      knownTags={knownTags}
    >
      <MemoBody memo={memo} linkTags />
    </EditableMemoCard>
  );
}

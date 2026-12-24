import { EditableMemoCard } from "@/components/memo/editable-memo-card";
import { MemoBody } from "@/components/memo/memo-body";
import type { memos } from "@/db/schema";

export function MemoCard({ memo }: { memo: typeof memos.$inferSelect }) {
  return (
    <EditableMemoCard id={memo.id} content={memo.content}>
      <MemoBody memo={memo} />
    </EditableMemoCard>
  );
}

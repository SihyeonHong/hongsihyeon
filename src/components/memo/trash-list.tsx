import { and, desc, isNotNull, lt } from "drizzle-orm";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { MemoBody } from "@/components/memo/memo-body";
import { TrashMemoCard } from "@/components/memo/trash-memo-card";
import { db } from "@/db";
import { memos } from "@/db/schema";

const RETENTION_DAYS = 30;

// 휴지통을 열 때 보관 기간이 지난 메모를 영구삭제한다 (docs/PLANNING_MEMO.md 6장 1번).
async function deleteExpiredMemos() {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - RETENTION_DAYS);

  await db
    .delete(memos)
    .where(and(isNotNull(memos.deletedAt), lt(memos.deletedAt, cutoff)));
}

export async function TrashList() {
  // 레이아웃 가드는 클라이언트 이동 시 다시 실행되지 않을 수 있어 조회 직전에 권한을 확인한다.
  const session = await auth();
  if (session?.user.role !== "admin") notFound();

  await deleteExpiredMemos();

  const rows = await db
    .select()
    .from(memos)
    .where(isNotNull(memos.deletedAt))
    .orderBy(desc(memos.deletedAt));

  if (rows.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">휴지통이 비어 있습니다.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {rows.map((memo) => (
        <li key={memo.id}>
          <TrashMemoCard id={memo.id}>
            <MemoBody memo={memo} />
          </TrashMemoCard>
        </li>
      ))}
    </ul>
  );
}

import { and, arrayContains, desc, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { MemoCard } from "@/components/memo/memo-card";
import { db } from "@/db";
import { memos } from "@/db/schema";

export async function MemoList({
  knownTags,
  activeTag,
}: {
  knownTags: string[];
  activeTag?: string;
}) {
  // 레이아웃 가드는 클라이언트 이동 시 다시 실행되지 않을 수 있어 조회 직전에 권한을 확인한다.
  const session = await auth();
  if (session?.user.role !== "admin") notFound();

  const rows = await db
    .select()
    .from(memos)
    .where(
      and(
        isNull(memos.deletedAt),
        activeTag ? arrayContains(memos.tags, [activeTag]) : undefined
      )
    )
    .orderBy(desc(memos.createdAt));

  if (rows.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        {activeTag
          ? `"${activeTag}" 태그가 붙은 메모가 없습니다.`
          : "아직 메모가 없습니다."}
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {rows.map((memo) => (
        <li key={memo.id}>
          <MemoCard memo={memo} knownTags={knownTags} />
        </li>
      ))}
    </ul>
  );
}

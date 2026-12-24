import { isNull, sql } from "drizzle-orm";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { memos } from "@/db/schema";

// 자동완성에 쓸 태그 목록. 휴지통에 있는 메모의 태그는 제외한다.
export async function getKnownTags() {
  // 레이아웃 가드는 클라이언트 이동 시 다시 실행되지 않을 수 있어 조회 직전에 권한을 확인한다.
  const session = await auth();
  if (session?.user.role !== "admin") notFound();

  const rows = await db
    .selectDistinct({ tag: sql<string>`unnest(${memos.tags})` })
    .from(memos)
    .where(isNull(memos.deletedAt));

  return rows.map((row) => row.tag).sort((a, b) => a.localeCompare(b, "ko"));
}

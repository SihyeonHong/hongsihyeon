"use server";

import { and, eq, isNotNull, isNull } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/db";
import { memos } from "@/db/schema";
import { addTag, TAG_MAX_COUNT, TAG_MAX_LENGTH } from "@/lib/memo-tags";

export type MemoActionState = { error: string } | undefined;

const MEMO_PATH = "/admin/miniapps/memo";

// 서버 액션은 /admin 레이아웃 가드와 무관하게 POST로 직접 호출될 수 있으므로
// 액션마다 admin 권한을 다시 확인한다.
async function isAdmin() {
  const session = await auth();
  return session?.user.role === "admin";
}

// 저장 조건: trim 후 1글자 이상 (docs/PLANNING_MEMO.md 3.4). 저장은 원문 그대로.
const ContentSchema = z
  .string()
  .refine((value) => value.trim().length > 0, "본문을 입력해주세요.");

// 앞뒤 공백을 떼고, 대소문자만 다른 중복은 하나로 합친다 (3.6).
const TagsSchema = z
  .array(
    z
      .string()
      .trim()
      .min(1, "빈 태그는 저장할 수 없습니다.")
      .max(TAG_MAX_LENGTH, `태그는 ${TAG_MAX_LENGTH}자까지 쓸 수 있습니다.`)
  )
  .max(TAG_MAX_COUNT, `태그는 ${TAG_MAX_COUNT}개까지 붙일 수 있습니다.`)
  .transform((tags) =>
    tags.reduce<string[]>((result, tag) => addTag(result, tag), [])
  );

const IdSchema = z.string().min(1);

function firstIssue(error: z.ZodError) {
  return error.issues[0]?.message ?? "입력값을 확인해주세요.";
}

export async function createMemo(
  content: string,
  tags: string[]
): Promise<MemoActionState> {
  if (!(await isAdmin())) return { error: "권한이 없습니다." };

  const parsedContent = ContentSchema.safeParse(content);
  const parsedTags = TagsSchema.safeParse(tags);
  if (!parsedContent.success) return { error: firstIssue(parsedContent.error) };
  if (!parsedTags.success) return { error: firstIssue(parsedTags.error) };

  await db
    .insert(memos)
    .values({ content: parsedContent.data, tags: parsedTags.data });

  revalidatePath(MEMO_PATH);
}

export async function updateMemo(
  id: string,
  content: string,
  tags: string[]
): Promise<MemoActionState> {
  if (!(await isAdmin())) return { error: "권한이 없습니다." };

  const parsedId = IdSchema.safeParse(id);
  const parsedContent = ContentSchema.safeParse(content);
  const parsedTags = TagsSchema.safeParse(tags);
  if (!parsedId.success) return { error: "잘못된 메모입니다." };
  if (!parsedContent.success) return { error: firstIssue(parsedContent.error) };
  if (!parsedTags.success) return { error: firstIssue(parsedTags.error) };

  // 휴지통에 있는 메모는 편집 불가 (3.5)
  const updated = await db
    .update(memos)
    .set({
      content: parsedContent.data,
      tags: parsedTags.data,
      updatedAt: new Date(),
    })
    .where(and(eq(memos.id, parsedId.data), isNull(memos.deletedAt)))
    .returning({ id: memos.id });
  if (updated.length === 0) return { error: "메모를 찾을 수 없습니다." };

  revalidatePath(MEMO_PATH);
}

export async function moveMemoToTrash(id: string): Promise<MemoActionState> {
  if (!(await isAdmin())) return { error: "권한이 없습니다." };

  const parsedId = IdSchema.safeParse(id);
  if (!parsedId.success) return { error: "잘못된 메모입니다." };

  const updated = await db
    .update(memos)
    .set({ deletedAt: new Date() })
    .where(and(eq(memos.id, parsedId.data), isNull(memos.deletedAt)))
    .returning({ id: memos.id });
  if (updated.length === 0) return { error: "메모를 찾을 수 없습니다." };

  revalidatePath(MEMO_PATH, "layout");
}

export async function restoreMemo(id: string): Promise<MemoActionState> {
  if (!(await isAdmin())) return { error: "권한이 없습니다." };

  const parsedId = IdSchema.safeParse(id);
  if (!parsedId.success) return { error: "잘못된 메모입니다." };

  const updated = await db
    .update(memos)
    .set({ deletedAt: null })
    .where(and(eq(memos.id, parsedId.data), isNotNull(memos.deletedAt)))
    .returning({ id: memos.id });
  if (updated.length === 0) return { error: "메모를 찾을 수 없습니다." };

  revalidatePath(MEMO_PATH, "layout");
}

// 5초 되돌리기 타이머는 클라이언트에서 처리하고, 타이머가 끝났을 때만 이 액션을 호출한다 (3.5).
// 휴지통에 있는 메모만 영구삭제 가능.
export async function deleteMemoPermanently(
  id: string
): Promise<MemoActionState> {
  if (!(await isAdmin())) return { error: "권한이 없습니다." };

  const parsedId = IdSchema.safeParse(id);
  if (!parsedId.success) return { error: "잘못된 메모입니다." };

  const deleted = await db
    .delete(memos)
    .where(and(eq(memos.id, parsedId.data), isNotNull(memos.deletedAt)))
    .returning({ id: memos.id });
  if (deleted.length === 0) return { error: "메모를 찾을 수 없습니다." };

  revalidatePath(MEMO_PATH, "layout");
}

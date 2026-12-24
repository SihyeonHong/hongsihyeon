import type { Metadata } from "next";
import Link from "next/link";
import { MemoList } from "@/components/memo/memo-list";
import { NewMemoDialog } from "@/components/memo/new-memo-dialog";
import { TagFilter } from "@/components/memo/tag-filter";
import { Button } from "@/components/ui/button";
import { getKnownTags } from "@/lib/memo-queries";

export const metadata: Metadata = {
  title: "메모 - Hong Sihyeon",
};

export default async function MemoPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string | string[] }>;
}) {
  const { tag } = await searchParams;
  const activeTag = typeof tag === "string" && tag ? tag : undefined;
  const knownTags = await getKnownTags();

  return (
    <div className="flex w-full flex-col gap-6 p-6 md:p-10">
      <h1 className="text-xl font-semibold">메모</h1>
      <div className="flex justify-end gap-2">
        {/* 거른 상태에서 만든 메모가 목록에서 바로 사라지지 않도록 그 태그를 미리 붙여 둔다. */}
        <NewMemoDialog
          knownTags={knownTags}
          initialTags={activeTag ? [activeTag] : undefined}
        />
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/miniapps/memo/trash" />}
        >
          휴지통
        </Button>
      </div>
      <TagFilter knownTags={knownTags} activeTag={activeTag} />
      <MemoList knownTags={knownTags} activeTag={activeTag} />
    </div>
  );
}

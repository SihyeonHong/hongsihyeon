import type { Metadata } from "next";
import Link from "next/link";
import { MemoList } from "@/components/memo/memo-list";
import { NewMemoDialog } from "@/components/memo/new-memo-dialog";
import { Button } from "@/components/ui/button";
import { getKnownTags } from "@/lib/memo-queries";

export const metadata: Metadata = {
  title: "메모 - Hong Sihyeon",
};

export default async function MemoPage() {
  const knownTags = await getKnownTags();

  return (
    <div className="flex w-full flex-col gap-6 p-6 md:p-10">
      <h1 className="text-xl font-semibold">메모</h1>
      <div className="flex gap-2">
        <NewMemoDialog knownTags={knownTags} />
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/miniapps/memo/trash" />}
        >
          휴지통
        </Button>
      </div>
      <MemoList knownTags={knownTags} />
    </div>
  );
}

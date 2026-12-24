import type { Metadata } from "next";
import Link from "next/link";
import { TrashList } from "@/components/memo/trash-list";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "휴지통 - Hong Sihyeon",
};

export default function MemoTrashPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-6 md:p-10">
      <h1 className="text-xl font-semibold">휴지통</h1>
      <p className="text-sm text-muted-foreground">
        휴지통에 넣은 지 30일이 지난 메모는 영구삭제됩니다.
      </p>
      <Button
        variant="outline"
        className="w-fit"
        nativeButton={false}
        render={<Link href="/admin/miniapps/memo" />}
      >
        메모로 돌아가기
      </Button>
      <TrashList />
    </div>
  );
}

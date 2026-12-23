import type { Metadata } from "next";
import { MemoList } from "@/components/memo/memo-list";

export const metadata: Metadata = {
  title: "메모 - Hong Sihyeon",
};

export default function MemoPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-6 md:p-10">
      <h1 className="text-xl font-semibold">메모</h1>
      <MemoList />
    </div>
  );
}

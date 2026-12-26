import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "미니앱 - Hong Sihyeon",
};

export default function MiniappsPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-6 md:p-10">
      <h1 className="text-xl font-semibold">미니앱</h1>
      <p className="text-sm text-muted-foreground">
        개인적으로 만들어 쓰는 작은 기능들을 모아두는 공간입니다. 아직 없음.
      </p>
    </div>
  );
}

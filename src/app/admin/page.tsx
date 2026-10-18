import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "관리자 - Hong Sihyeon",
};

export default async function AdminPage() {
  const session = await auth();

  return (
    <div className="flex w-full flex-col gap-6 p-6 md:p-10">
      <h1 className="text-xl font-semibold">관리자 페이지</h1>
      <p className="text-sm text-muted-foreground">
        {session?.user.username}님, 관리자 권한으로 접속했습니다.
      </p>

      <Button
        variant="outline"
        className="w-fit"
        nativeButton={false}
        render={<Link href="/admin/miniapps" />}
      >
        미니앱
      </Button>
    </div>
  );
}

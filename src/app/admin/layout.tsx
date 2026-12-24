import type { ReactNode } from "react";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    notFound();
  }

  // globals.css가 이 속성을 보고 페이지 전체(사이드바, 다이얼로그 포함)의 primary 색을 바꾼다.
  return (
    <div data-admin className="contents">
      {children}
    </div>
  );
}

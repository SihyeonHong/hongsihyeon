"use client";

import { useEffect, useState, useTransition, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  deleteMemoPermanently,
  restoreMemo,
  type MemoActionState,
} from "@/lib/actions/memo";

const UNDO_SECONDS = 5;

export function TrashMemoCard({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  // null이면 대기 상태, 숫자면 영구삭제까지 남은 초 (docs/PLANNING_MEMO.md 3.5).
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [pending, startTransition] = useTransition();
  const counting = secondsLeft !== null;

  function run(action: (id: string) => Promise<MemoActionState>) {
    startTransition(async () => {
      try {
        const result = await action(id);
        if (result?.error) toast.error(result.error);
      } catch {
        toast.error("처리하지 못했습니다. 잠시 후 다시 시도해주세요.");
      }
    });
  }

  // 카운트다운 중 화면을 떠나면 타이머가 정리되어 삭제되지 않는다.
  useEffect(() => {
    if (secondsLeft === null) return;

    const timer = setTimeout(() => {
      if (secondsLeft > 1) {
        setSecondsLeft(secondsLeft - 1);
        return;
      }
      setSecondsLeft(null);
      run(deleteMemoPermanently);
    }, 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 남은 초가 바뀔 때만 타이머를 다시 건다.
  }, [secondsLeft]);

  return (
    <article className="flex cursor-default items-start gap-2 rounded-sm bg-muted p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-3">{children}</div>
      <div className="-mt-1 -mr-1 flex gap-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="cursor-pointer hover:bg-foreground/5"
          disabled={pending || counting}
          onClick={() => run(restoreMemo)}
        >
          복원
        </Button>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          // 카운트다운 문구로 바뀌어도 폭이 변하지 않게 한다.
          className="min-w-24 cursor-pointer tabular-nums"
          disabled={pending}
          onClick={() => setSecondsLeft(counting ? null : UNDO_SECONDS)}
        >
          {counting ? `되돌리기 (${secondsLeft})` : "영구삭제"}
        </Button>
      </div>
    </article>
  );
}

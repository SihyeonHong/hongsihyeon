"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { createMemo } from "@/lib/actions/memo";

export function NewMemoDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      disablePointerDismissal
      onOpenChange={(nextOpen, details) => {
        // 저장/취소 버튼으로만 닫힌다 (docs/PLANNING_MEMO.md 3.2). ESC 등은 무시.
        if (!nextOpen && details.reason !== "close-press") {
          details.cancel();
          return;
        }
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger render={<Button className="w-fit" />}>
        새 메모
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>새 메모</DialogTitle>
        {/* 닫히면 언마운트되므로 다시 열 때 항상 빈 상태로 시작한다. */}
        <NewMemoForm onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function NewMemoForm({ onSaved }: { onSaved: () => void }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const canSave = content.trim().length > 0 && !pending;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canSave) return;

    setError(undefined);
    startTransition(async () => {
      // 요청 자체가 실패해도 작성 중인 본문을 잃지 않도록 다이얼로그 안에서 처리한다.
      try {
        const result = await createMemo(content);
        if (result?.error) setError(result.error);
        else onSaved();
      } catch {
        setError("저장하지 못했습니다. 잠시 후 다시 시도해주세요.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Textarea
        aria-label="본문"
        placeholder="메모를 입력하세요"
        className="max-h-[60dvh] min-h-40"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        readOnly={pending}
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <DialogClose
          disabled={pending}
          render={<Button type="button" variant="outline" />}
        >
          취소
        </DialogClose>
        <Button type="submit" disabled={!canSave}>
          {pending ? "저장 중..." : "저장"}
        </Button>
      </div>
    </form>
  );
}

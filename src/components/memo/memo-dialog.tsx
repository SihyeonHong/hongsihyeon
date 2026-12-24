"use client";

import {
  useState,
  useTransition,
  type FormEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import type { MemoActionState } from "@/lib/actions/memo";

type MemoFormProps = {
  initialContent?: string;
  onSave: (content: string) => Promise<MemoActionState>;
};

export function MemoDialog({
  title,
  open,
  onOpenChange,
  trigger,
  initialContent,
  onSave,
}: MemoFormProps & {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
}) {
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
        onOpenChange(nextOpen);
      }}
    >
      {trigger}
      <DialogContent>
        <DialogTitle>{title}</DialogTitle>
        {/* 닫히면 언마운트되므로 다시 열 때 항상 initialContent로 시작한다. */}
        <MemoForm
          initialContent={initialContent}
          onSave={onSave}
          onSaved={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

function MemoForm({
  initialContent = "",
  onSave,
  onSaved,
}: MemoFormProps & { onSaved: () => void }) {
  const [content, setContent] = useState(initialContent);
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
        const result = await onSave(content);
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

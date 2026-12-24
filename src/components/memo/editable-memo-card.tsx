"use client";

import { PencilIcon, Trash2Icon } from "lucide-react";
import { useState, useTransition, type ReactNode } from "react";
import { toast } from "sonner";
import { MemoDialog } from "@/components/memo/memo-dialog";
import { Button } from "@/components/ui/button";
import { moveMemoToTrash, updateMemo } from "@/lib/actions/memo";


// 수정 버튼을 누르거나 카드를 더블클릭하면 수정 다이얼로그가 열린다 (docs/PLANNING_MEMO.md 3.3).
export function EditableMemoCard({
  id,
  content,
  tags,
  knownTags,
  children,
}: {
  id: string;
  content: string;
  tags: string[];
  knownTags: string[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  // 확인 없이 바로 휴지통으로 옮긴다 (3.1). 휴지통에서 복원할 수 있다.
  function handleTrash() {
    startTransition(async () => {
      try {
        const result = await moveMemoToTrash(id);
        if (result?.error) toast.error(result.error);
      } catch {
        toast.error("휴지통으로 옮기지 못했습니다. 잠시 후 다시 시도해주세요.");
      }
    });
  }

  return (
    <>
      <article
        className="flex cursor-default items-start gap-2 rounded-sm bg-muted p-4"
        onDoubleClick={(event) => {
          // 버튼이나 태그 링크를 빠르게 두 번 누른 것은 카드의 더블클릭으로 치지 않는다.
          if ((event.target as Element).closest("a, button")) return;
          setOpen(true);
        }}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-3">{children}</div>
        <div className="-mt-1 -mr-1 flex gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="메모 수정"
            title="메모 수정"
            // ghost의 hover 배경(bg-muted)은 카드 배경과 같아 보이지 않으므로 바꾼다.
            className="cursor-pointer text-muted-foreground hover:bg-foreground/5"
            disabled={pending}
            onClick={() => setOpen(true)}
          >
            <PencilIcon />
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="icon-sm"
            aria-label="휴지통으로 이동"
            title="휴지통으로 이동"
            className="cursor-pointer"
            disabled={pending}
            onClick={handleTrash}
          >
            <Trash2Icon />
          </Button>
        </div>
      </article>
      {/* 포털 안의 이벤트도 React 트리로 버블링되므로 article 바깥에 둔다. */}
      <MemoDialog
        title="메모 수정"
        open={open}
        onOpenChange={setOpen}
        initialContent={content}
        initialTags={tags}
        knownTags={knownTags}
        onSave={(nextContent, nextTags) =>
          updateMemo(id, nextContent, nextTags)
        }
      />
    </>
  );
}

"use client";

import { useState } from "react";
import { MemoDialog } from "@/components/memo/memo-dialog";
import { updateMemo } from "@/lib/actions/memo";

// 본문을 더블클릭하면 수정 다이얼로그가 열린다 (docs/PLANNING_MEMO.md 3.3).
export function EditableMemoContent({
  id,
  content,
}: {
  id: string;
  content: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <p
        className="text-sm break-words whitespace-pre-wrap"
        onDoubleClick={() => setOpen(true)}
      >
        {content}
      </p>
      <MemoDialog
        title="메모 수정"
        open={open}
        onOpenChange={setOpen}
        initialContent={content}
        onSave={(nextContent) => updateMemo(id, nextContent)}
      />
    </>
  );
}

"use client";

import { useState } from "react";
import { MemoDialog } from "@/components/memo/memo-dialog";
import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";
import { createMemo } from "@/lib/actions/memo";

export function NewMemoDialog({
  knownTags,
  initialTags,
}: {
  knownTags: string[];
  initialTags?: string[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <MemoDialog
      title="새 메모"
      open={open}
      onOpenChange={setOpen}
      trigger={
        <DialogTrigger render={<Button className="w-fit" />}>
          새 메모
        </DialogTrigger>
      }
      initialTags={initialTags}
      knownTags={knownTags}
      onSave={createMemo}
    />
  );
}

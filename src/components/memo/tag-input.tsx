"use client";

import { Combobox } from "@base-ui/react/combobox";
import { XIcon } from "lucide-react";
import { useRef } from "react";
import { badgeVariants } from "@/components/ui/badge";
import { addTag, isSameTag, TAG_MAX_LENGTH } from "@/lib/memo-tags";
import { cn } from "@/lib/utils";

export function TagInput({
  id,
  tags,
  onTagsChange,
  draft,
  onDraftChange,
  knownTags,
  readOnly,
}: {
  id: string;
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  // 아직 태그로 추가하지 않은 입력 중인 글자
  draft: string;
  onDraftChange: (draft: string) => void;
  knownTags: string[];
  readOnly: boolean;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);

  const query = draft.trim().toLowerCase();
  const options = knownTags.filter(
    (tag) =>
      tag.toLowerCase().includes(query) &&
      !tags.some((selected) => isSameTag(selected, tag))
  );
  // 처음 쓰는 태그면 목록 맨 아래에 추가 항목으로 보여준다.
  const isNewTag =
    addTag(tags, draft) !== tags &&
    !knownTags.some((known) => isSameTag(known, draft.trim()));
  const newTag = isNewTag ? draft.trim() : null;
  const items = newTag ? [...options, newTag] : options;

  return (
    <Combobox.Root
      multiple
      autoHighlight
      items={items}
      filteredItems={items}
      value={tags}
      onValueChange={(nextTags, details) => {
        // Base UI는 목록이 닫힌 상태의 ESC로 선택을 모두 지우는데, 태그가 날아가지 않게 막는다.
        if (details.reason === "escape-key") return;
        onTagsChange(nextTags);
        if (details.reason === "item-press") onDraftChange("");
      }}
      // 목록이 닫힐 때 Base UI가 입력값을 비우려 해도 쓰던 글자를 유지한다.
      // 글자 변경은 아래 onChange에서 받는다.
      inputValue={draft}
      readOnly={readOnly}
    >
      <Combobox.Chips
        ref={anchorRef}
        className="flex min-h-8 flex-wrap items-center gap-1.5 rounded-sm bg-muted px-2.5 py-1 focus-within:ring-3 focus-within:ring-ring/50"
      >
        {tags.map((tag) => (
          <Combobox.Chip
            key={tag}
            className={cn(badgeVariants({ variant: "tag" }), "cursor-default")}
          >
            {tag}
            <Combobox.ChipRemove
              aria-label={`${tag} 태그 빼기`}
              className="-mr-1 cursor-pointer rounded-full p-0.5 hover:bg-foreground/10"
            >
              <XIcon className="size-3" />
            </Combobox.ChipRemove>
          </Combobox.Chip>
        ))}
        <Combobox.Input
          id={id}
          placeholder={tags.length === 0 ? "태그 입력" : undefined}
          maxLength={TAG_MAX_LENGTH}
          className="h-6 min-w-20 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-sm"
          // 한글 조합 중에도 목록이 바로 걸러지도록 직접 받는다.
          onChange={(event) => onDraftChange(event.currentTarget.value)}
          onKeyDown={(event) => {
            // 태그를 고르는 Enter가 메모 저장으로 이어지지 않게 한다.
            if (event.key === "Enter") event.preventDefault();
          }}
        />
      </Combobox.Chips>
      <Combobox.Portal>
        <Combobox.Positioner
          anchor={anchorRef}
          // 아래로 열면 저장/취소 버튼을 가린다.
          side="top"
          align="start"
          sideOffset={4}
          className="z-50"
        >
          <Combobox.Popup className="max-h-[min(15rem,var(--available-height))] w-(--anchor-width) overflow-y-auto rounded-sm bg-popover p-1 text-sm text-popover-foreground shadow-lg outline-none data-empty:hidden">
            <Combobox.List>
              {(tag: string) => (
                <Combobox.Item
                  key={tag}
                  value={tag}
                  className="cursor-pointer rounded-sm px-2 py-1 break-words outline-none data-highlighted:bg-muted"
                >
                  {tag === newTag ? `새 태그 "${tag}" 추가` : tag}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

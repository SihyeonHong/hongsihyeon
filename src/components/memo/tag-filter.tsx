import { TagLink } from "@/components/memo/tag-link";

export function TagFilter({
  knownTags,
  activeTag,
}: {
  knownTags: string[];
  activeTag?: string;
}) {
  if (knownTags.length === 0 && !activeTag) return null;

  return (
    <nav aria-label="태그 필터">
      <ul className="flex flex-wrap gap-1.5">
        <li className="flex">
          <TagLink active={!activeTag} />
        </li>
        {knownTags.map((tag) => (
          <li key={tag} className="flex">
            <TagLink tag={tag} active={tag === activeTag} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

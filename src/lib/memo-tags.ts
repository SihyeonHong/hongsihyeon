// 태그 입력 화면과 서버 액션이 함께 쓰는 규칙 (docs/PLANNING_MEMO.md 3.6).
export const TAG_MAX_LENGTH = 30;
export const TAG_MAX_COUNT = 20;

export function isSameTag(a: string, b: string) {
  return a.toLowerCase() === b.toLowerCase();
}

// 앞뒤 공백을 떼고 추가한다. 비어 있거나 이미 있는 태그면 그대로 돌려주고,
// 대소문자만 다른 기존 태그가 있으면 기존 표기를 따른다.
export function addTag(
  tags: string[],
  rawTag: string,
  knownTags: string[] = []
) {
  const tag = rawTag.trim();
  if (!tag || tags.some((existing) => isSameTag(existing, tag))) return tags;
  return [...tags, knownTags.find((known) => isSameTag(known, tag)) ?? tag];
}

export interface SectionPosition {
  id: string;
  top: number;
}

export interface ResolveActiveSectionParams {
  sections: ReadonlyArray<SectionPosition>;
  scrollY: number;
  innerHeight: number;
  scrollHeight: number;
  headerOffset?: number;
}

/**
 * Deterministically picks which page section corresponds to the current scroll
 * position, handling both the very top (#home) and bottom (#contact) reliably.
 */
export function resolveActiveSectionId({
  sections,
  scrollY,
  innerHeight,
  scrollHeight,
  headerOffset = 120,
}: ResolveActiveSectionParams): string {
  if (sections.length === 0) return 'home';

  if (scrollY <= 12) {
    return sections[0].id;
  }

  if (scrollHeight > 0 && scrollY + innerHeight >= scrollHeight - 24) {
    return sections[sections.length - 1].id;
  }

  const probe = scrollY + headerOffset;
  let active = sections[0].id;

  for (const section of sections) {
    if (section.top <= probe) {
      active = section.id;
    } else {
      break;
    }
  }

  return active;
}

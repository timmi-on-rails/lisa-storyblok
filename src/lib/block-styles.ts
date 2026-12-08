type SectionOptions = {
  background?: string;
  spacing?: string;
};

const backgrounds = new Set(["light", "dark", "accent"]);
const spacings = new Set(["compact", "spacious"]);

export function getSectionClasses(options: SectionOptions) {
  const background = backgrounds.has(options.background ?? "")
    ? options.background
    : "light";
  const spacing = spacings.has(options.spacing ?? "") ? options.spacing : "spacious";

  return `section-theme--${background} section-space--${spacing}`;
}

export function getAlignmentClass(alignment?: string) {
  switch (alignment) {
    case "left":
      return "text-left";
    case "right":
      return "text-right";
    default:
      return "text-left";
  }
}

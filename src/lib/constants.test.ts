import { describe, it, expect } from "vitest";
import { DIFFICULTY_COLORS } from "./constants";

describe("DIFFICULTY_COLORS theme tokens (#5717)", () => {
  it("provides high-contrast cyan styling and subtle border glow for hard difficulty pills", () => {
    const hard = DIFFICULTY_COLORS.hard;
    expect(hard.label).toBe("Hard");
    expect(hard.bg).toContain("bg-cyan-500/15");
    expect(hard.bg).toContain("border-cyan-400/40");
    expect(hard.bg).toContain("shadow-[0_0_12px_rgba(34,211,238,0.28)]");
    expect(hard.text).toContain("text-cyan-200");
  });

  it("preserves easy, medium, and legendary tokens cleanly", () => {
    expect(DIFFICULTY_COLORS.easy.label).toBe("Easy");
    expect(DIFFICULTY_COLORS.medium.label).toBe("Medium");
    expect(DIFFICULTY_COLORS.legendary.label).toBe("Legendary");
  });
});

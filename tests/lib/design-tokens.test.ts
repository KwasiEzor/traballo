import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** WCAG contrast of the token pairs the interface actually pairs up. */
const css = readFileSync("src/app/globals.css", "utf8");

function tokens(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  const block = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]])
  );
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT_PAIRS = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["foreground", "muted"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "muted"],
  ["primary", "background"],
  ["primary", "card"],
  ["primary-foreground", "primary"],
  ["accent-foreground", "primary-subtle"],
  ["action-foreground", "action"],
  ["helmet", "deep"],
  ["deep-foreground", "deep"],
  ["deep-muted", "deep"],
  ["helmet-foreground", "helmet"],
  ["foreground", "helmet-subtle"],
  ["success", "success-subtle"],
  ["success", "card"],
  ["success-foreground", "success"],
  ["warning-foreground", "warning-subtle"],
  ["destructive", "destructive-subtle"],
  ["destructive", "card"],
  ["destructive-foreground", "destructive"],
  ["sidebar-primary-foreground", "sidebar-primary"],
] as const;

describe.each([
  ["light", ":root"],
  ["dark", ".dark"],
])("design tokens (%s)", (_name, selector) => {
  const t = tokens(selector);

  it.each(TEXT_PAIRS)("%s on %s reads at AA (4.5:1)", (fg, bg) => {
    expect(contrast(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ["input", "card"],
    ["ring", "background"],
  ])("%s on %s is visible (3:1)", (fg, bg) => {
    expect(contrast(t[fg], t[bg])).toBeGreaterThanOrEqual(3);
  });
});

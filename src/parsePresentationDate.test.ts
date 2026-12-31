import { describe, expect, it } from "vitest";
import { parsePresentationDate } from "./parsePresentationDate";

describe("parsePresentationDate", () => {
  it.each([
    ["2026", "1227", "2026-12-27"],
    ["2024", "0229", "2024-02-29"],
  ])("parses %s/%s as %s", (year, monthDay, expected) => {
    const date = parsePresentationDate(year, monthDay);

    expect(date).toBeInstanceOf(Temporal.PlainDate);
    expect(date.toString()).toBe(expected);
  });

  it.each([
    ["2025", "0229"],
    ["2026", "0431"],
    ["2026", "1301"],
    ["2026", "101"],
    ["26", "0101"],
    ["abcd", "0101"],
  ])("rejects %s/%s", (year, monthDay) => {
    expect(() => parsePresentationDate(year, monthDay)).toThrow(RangeError);
  });
});

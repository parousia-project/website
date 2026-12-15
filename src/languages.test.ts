import { describe, expect, test } from "bun:test";
import { LANGUAGES, LANGUAGE_ROWS } from "./languages";

describe("languages", () => {
  test("lists each of the 24 languages once", () => {
    const codes = LANGUAGES.map((language) => language.code);
    expect(codes).toHaveLength(24);
    expect(new Set(codes).size).toBe(codes.length);
  });

  test("gives every language a name in its own script", () => {
    for (const language of LANGUAGES) expect(language.name.trim()).not.toBe("");
    expect(LANGUAGES.find((language) => language.code === "ja")?.name).toBe("日本語");
  });

  test("marks Arabic and Persian right to left, and nothing else", () => {
    const rtl = LANGUAGES.filter((language) => language.rtl).map((language) => language.code);
    expect(rtl.sort()).toEqual(["ar", "fa"]);
  });

  test("keeps the rows even, so none of them runs short", () => {
    expect(new Set(LANGUAGE_ROWS.map((row) => row.length)).size).toBe(1);
  });
});

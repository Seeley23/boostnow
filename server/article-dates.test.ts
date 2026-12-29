import { describe, expect, it } from "vitest";
import { dateLine, resolveArticleDates, toWarsawIso } from "../shared/articleDates";
import { getMetaForPath } from "./page-meta";

describe("daty wpisu", () => {
  it("dodaje godzinę i strefę polską (lato +02:00, zima +01:00)", () => {
    expect(toWarsawIso("2026-06-02T19:26:06.000Z")).toBe("2026-06-02T21:26:06+02:00");
    expect(toWarsawIso("2026-12-28")).toBe("2026-12-28T00:00:00+01:00");
    expect(toWarsawIso("2026-06-02")).toBe("2026-06-02T00:00:00+02:00");
  });

  it("linia pod tytułem pokazuje obie daty", () => {
    const d = resolveArticleDates({ date: "2026-12-28", datePublished: "2026-06-02T19:26:06.000Z" })!;
    expect(dateLine(d)).toBe("Opublikowano: 2 czerwca 2026 · Zaktualizowano: 28 grudnia 2026");
  });

  it("modyfikacja nie jest wcześniejsza niż publikacja", () => {
    const d = resolveArticleDates({ date: "2026-01-01", datePublished: "2026-02-01" })!;
    expect(d.modifiedIso >= d.publishedIso).toBe(true);
  });

  it("JSON-LD wpisu: BlogPosting, pełne daty, autor Person, meta article:*", () => {
    const meta = getMetaForPath("/blog/jak-pojawic-sie-w-chatgpt")!;
    const graph = (meta.schema!.find((s) => s["@graph"]) as any)["@graph"];
    const post = graph.find((n: any) => n["@type"] === "BlogPosting");
    expect(post.datePublished).toBe("2026-06-02T21:26:06+02:00");
    expect(post.dateModified).toBe("2026-12-28T00:00:00+01:00");
    expect(post.author["@type"]).toBe("Person");
    expect(graph.some((n: any) => n["@type"] === "Article")).toBe(false);
    expect(meta.articleDates).toEqual({ published: post.datePublished, modified: post.dateModified });
  });
});

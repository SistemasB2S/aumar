import { test } from "node:test";
import { strict as assert } from "node:assert";
import { insights, getInsight } from "./insights-data";

test("exatamente os 3 artigos aprovados, na ordem", () => {
  assert.deepEqual(insights.map(i => i.slug), ["helukabel-expomafe", "use-primicia", "investmasters"]);
});

test("cada artigo tem título, categoria, resumo, lead, corpo e fonte B2S", () => {
  for (const post of insights) {
    assert.ok(post.title.length > 10);
    assert.ok(post.category.length > 3);
    assert.ok(post.excerpt.length > 40);
    assert.ok(post.lead.length > 40);
    assert.ok(post.blocks.length >= 4);
    assert.match(post.source.url, /^https:\/\/b2smarketing\.com\.br\//);
  }
});

test("InvestMasters é relato de projeto, não matéria publicada", () => {
  assert.equal(getInsight("investmasters")?.sublabel, "Relato de projeto");
});

test("USE Primícia usa a foto real local; os demais usam capas gráficas", () => {
  assert.equal(getInsight("use-primicia")?.cover.kind, "photo");
  assert.equal(getInsight("helukabel-expomafe")?.cover.kind, "logo");
  assert.equal(getInsight("investmasters")?.cover.kind, "type");
});

test("slugs são únicos e válidos para URL", () => {
  const slugs = insights.map(i => i.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
});

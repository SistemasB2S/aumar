import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { clientLogos } from "../../lib/client-logos";
import { novoClientLogos } from "./NovoPage";

describe("Corporate-only trajectory brands", () => {
  test("The corporate list contains exactly 18 brands", () => assert.equal(novoClientLogos.length, 18));
  test("Ramalhos Brasil appears exactly once", () => assert.equal(novoClientLogos.filter(l => l.name === "Ramalhos Brasil").length, 1));
  test("Pura is absent from the corporate list", () => assert.equal(novoClientLogos.filter(l => /pura/i.test(l.name)).length, 0));
  test("The remaining 17 names and original image URLs are unchanged", () => {
    const retained = clientLogos.filter(l => l.name !== "Grupo Pura");
    assert.equal(retained.length, 17);
    assert.deepEqual(novoClientLogos.filter(l => l.name !== "Ramalhos Brasil"), retained);
  });
  test("The shared homepage list still contains Grupo Pura", () => assert.equal(clientLogos.filter(l => l.name === "Grupo Pura").length, 1));
  test("Ramalhos occupies the original Pura position", () => assert.equal(novoClientLogos[11]?.name, "Ramalhos Brasil"));
});
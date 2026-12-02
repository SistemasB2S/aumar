import { test } from "node:test";
import { strict as assert } from "node:assert";
import { pilares } from "./NovoPage";

test("quatro pilares na ordem aprovada com 17 itens (4/4/5/4)", () => {
  assert.deepEqual(pilares.map(p => p.t.split(" |")[0]), ["Brand", "People", "Experience", "Digital"]);
  assert.deepEqual(pilares.map(p => p.itens.length), [4, 4, 5, 4]);
});

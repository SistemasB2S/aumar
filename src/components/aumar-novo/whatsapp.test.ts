import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const files = [
  "NovoPage.tsx",
  "AumarFloatingWhatsApp.tsx",
  "InsightArticle.tsx",
  "../../routes/antiga.tsx",
];

test("todo CTA do site aponta para o WhatsApp 19 98605-9558", () => {
  for (const f of files) {
    const src = readFileSync(join(import.meta.dirname, f), "utf8");
    assert.ok(
      src.includes("5519986059558"),
      `${f} deve apontar para o WhatsApp 5519986059558`,
    );
    assert.ok(
      !src.includes("5519999606903"),
      `${f} não deve mais usar o número antigo`,
    );
  }
});

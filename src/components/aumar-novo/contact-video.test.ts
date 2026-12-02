import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const src = readFileSync(join(import.meta.dirname, "NovoPage.tsx"), "utf8");
const css = readFileSync(join(import.meta.dirname, "novo.css"), "utf8");
const home = readFileSync(join(import.meta.dirname, "../../routes/antiga.tsx"), "utf8");

test("a seção de contato da /novo usa o vídeo aprovado, mudo e em loop", () => {
  const i = src.indexOf('id="contato"');
  assert.ok(i > -1, "a seção #contato deve existir");
  const section = src.slice(i, src.indexOf("</section>", i));
  assert.ok(section.includes("novo-contact-video"), "o vídeo deve estar na seção de contato");
  assert.ok(section.includes("contactVideo.url"), "o vídeo deve vir do asset contact-video");
  assert.ok(
    section.includes("muted") && section.includes("loop") && section.includes("playsInline"),
    "o vídeo deve tocar sem som e em loop",
  );
  assert.ok(
    src.includes('import contactVideo from "@/assets/contact-video.mp4.asset.json"'),
    "o asset do vídeo deve ser importado",
  );
  assert.ok(css.includes(".aumar-novo .novo-contact-video"), "o estilo deve ficar restrito a /novo");
});

test("a home original não recebe o vídeo da /novo", () => {
  assert.ok(!home.includes("novo-contact-video"), "a home não deve conter o vídeo de /novo");
});

test("a seção de avaliações usa o vídeo do mar, mudo e em loop", () => {
  const i = src.indexOf('id="google-reviews"');
  assert.ok(i > -1, "a seção #google-reviews deve existir");
  const section = src.slice(i, src.indexOf("</section>", i));
  assert.ok(section.includes("novo-reviews-video"), "o vídeo do mar deve estar na seção de avaliações");
  assert.ok(section.includes("seaVideo.url"), "o vídeo deve vir do asset sea-video");
  assert.ok(
    section.includes("muted") && section.includes("loop") && section.includes("playsInline"),
    "o vídeo do mar deve tocar sem som e em loop",
  );
  assert.ok(
    src.includes('import seaVideo from "@/assets/sea-video.mp4.asset.json"'),
    "o asset do vídeo do mar deve ser importado",
  );
  assert.ok(css.includes(".aumar-novo .novo-reviews-video"), "o estilo deve ficar restrito a /novo");
  assert.ok(!home.includes("novo-reviews-video"), "a home não deve conter o vídeo do mar");
});


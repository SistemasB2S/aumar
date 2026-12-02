import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { googleReviews, portfolio } from "./portfolio";

describe("Verified evidence for /novo", () => {
  test("Google rating is 4.9 out of 5", () => assert.equal(googleReviews.rating, 4.9));
  test("Google count is 48 total reviews", () => assert.equal(googleReviews.total, 48));
  test("Google evidence is dated 23 October 2026", () => assert.equal(googleReviews.checkedOn, "23/10/2026"));
  test("Google link targets the verified profile", () => assert.equal(new URL(googleReviews.url).searchParams.get("query_place_id"), "ChIJhW_GJ8WbyJQRewbQwRAQVWU"));
  test("Exactly nine selected projects are present", () => assert.equal(portfolio.length, 9));
  test("Selected project IDs retain Bruno's exact order", () => {
    assert.deepEqual(portfolio.map(p => p.url.split("/")[4]), ["41184551", "41180095", "33144837", "33138741", "33072593", "33067805", "33133999", "36069327", "44588689"]);
  });
  test("Every selected project appears once", () => assert.equal(new Set(portfolio.map(p => p.url)).size, 9));
  test("All project links are the exact canonical URLs", () => {
    assert.deepEqual(portfolio.map(p => p.url), [
      "https://www.behance.net/gallery/41184551/Identidade-MB-Filmes",
      "https://www.behance.net/gallery/41180095/Anuncio-Revista-Vie-Privilege",
      "https://www.behance.net/gallery/33144837/Vila-do-Forro-CTN",
      "https://www.behance.net/gallery/33138741/Sao-Joao-de-Nois-Tudim-CTN",
      "https://www.behance.net/gallery/33072593/Anuncios-Ramalhos-Brasil",
      "https://www.behance.net/gallery/33067805/Papelaria-Ramalhos-Brasil",
      "https://www.behance.net/gallery/33133999/Identidade-CTN-Centro-de-Tradicoes-Nordestinas",
      "https://www.behance.net/gallery/36069327/Anuncios-Revista-Sega-Construtora",
      "https://www.behance.net/gallery/44588689/Nova-Dojo-Fight",
    ]);
  });
  test("Unselected historical projects are excluded", () => {
    const excluded = ["41732459", "34891363", "56404061", "36071231", "33597477", "56793861", "54996903", "34686869", "36332215", "45365617", "57152155"];
    assert.equal(portfolio.some(p => excluded.includes(p.url.split("/")[4])), false);
  });
});
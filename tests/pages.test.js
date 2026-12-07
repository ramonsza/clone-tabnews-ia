import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra a mensagem de em construção", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    // Verifica o <h1>, pois o <title> da página também contém "Em construção".
    expect(html).toMatch(/<h1[^>]*>[^<]*Em construção[^<]*<\/h1>/);
  });
});

describe("GET /pagina-que-nao-existe", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});

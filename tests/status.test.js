import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o status do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const updatedAt = new Date(body.updated_at);
    expect(updatedAt.toISOString()).toBe(body.updated_at);
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);

    const { database } = body.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    expect(database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status (sem expect)", () => {
  test("responde a requisição", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});

import { spawn } from "node:child_process";

const PORT = Number(process.env.TEST_PORT ?? 3100);
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${server.exitCode})`,
      );
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms`);
}

function stopServer(server) {
  if (server.exitCode !== null) return Promise.resolve();

  return new Promise((resolve) => {
    server.once("exit", resolve);
    // Encerra o grupo de processos inteiro (npx + next e seus filhos).
    process.kill(-server.pid, "SIGTERM");
  });
}

export default async function setup({ provide }) {
  // `next start` roda com NODE_ENV=production e não carrega o
  // .env.development; carrega aqui para o servidor herdar as credenciais.
  process.loadEnvFile(".env.development");

  const server = spawn("npx", ["next", "start", "--port", String(PORT)], {
    stdio: ["ignore", "ignore", "inherit"],
    detached: true,
  });

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return () => stopServer(server);
}

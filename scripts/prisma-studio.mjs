import { existsSync, readdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const minimumVersion = [22, 5, 0];

function parseVersion(value) {
  return value.replace(/^v/, "").split(".").map((part) => Number(part) || 0);
}

function compareVersions(left, right) {
  for (let index = 0; index < 3; index += 1) {
    if ((left[index] ?? 0) !== (right[index] ?? 0)) {
      return (left[index] ?? 0) - (right[index] ?? 0);
    }
  }
  return 0;
}

function findCompatibleNode() {
  if (compareVersions(parseVersion(process.version), minimumVersion) >= 0) {
    return process.execPath;
  }

  const versionsDirectory = path.join(os.homedir(), ".nvm", "versions", "node");
  if (!existsSync(versionsDirectory)) return null;

  const candidates = readdirSync(versionsDirectory)
    .filter((version) => compareVersions(parseVersion(version), minimumVersion) >= 0)
    .sort((left, right) => compareVersions(parseVersion(right), parseVersion(left)));

  for (const version of candidates) {
    const executable = path.join(versionsDirectory, version, "bin", "node");
    if (existsSync(executable)) return executable;
  }
  return null;
}

const nodeExecutable = findCompatibleNode();
if (!nodeExecutable) {
  console.error(
    "Prisma Studio cần Node.js >=22.5. Hãy cài Node 22/24 bằng nvm rồi chạy lại npm run db:studio.",
  );
  process.exit(1);
}

const prismaCli = path.resolve("node_modules/prisma/build/index.js");
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("Thiếu DATABASE_URL trong .env — trỏ tới database PostgreSQL trước khi chạy Prisma Studio.");
  process.exit(1);
}
const child = spawn(
  nodeExecutable,
  [prismaCli, "studio", "--url", databaseUrl, ...process.argv.slice(2)],
  { stdio: "inherit", env: process.env },
);

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exitCode = code ?? 1;
});

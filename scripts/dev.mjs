// Runs the client and server dev servers together, with colored, prefixed
// output. Replaces `concurrently`, which on Windows spawns the bare name
// "cmd.exe" and fails with ENOENT when System32 isn't on PATH. Using
// `shell: true` makes Node resolve the shell via the absolute %ComSpec%
// path instead, so this works regardless of PATH.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const RESET = "\x1b[0m";

const targets = [
  { name: "client", color: "\x1b[36m" }, // cyan
  { name: "server", color: "\x1b[35m" }, // magenta
];

let shuttingDown = false;

const children = targets.map(({ name, color }) => {
  // Pass the whole command as one string (not args + shell:true) to avoid the
  // DEP0190 warning. cwd scopes it to each workspace.
  const child = spawn("npm run dev", {
    cwd: join(root, name),
    shell: true,
    stdio: ["ignore", "pipe", "pipe"],
    env: process.env,
  });

  const prefix = `${color}[${name}]${RESET} `;
  const forward = (stream, out) => {
    let buf = "";
    stream.on("data", (chunk) => {
      buf += chunk.toString();
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) out.write(prefix + line + "\n");
    });
  };
  forward(child.stdout, process.stdout);
  forward(child.stderr, process.stderr);

  child.on("exit", (code) => {
    process.stdout.write(prefix + `exited with code ${code}\n`);
    shutdown();
  });

  return child;
});

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const c of children) {
    try {
      c.kill();
    } catch {
      /* already gone */
    }
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

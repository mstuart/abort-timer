import { execFile } from "node:child_process";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "ava";

const execute = promisify(execFile);

test("active initial and reset timers do not keep a Node process alive", async (t) => {
  const fixture = fileURLToPath(
    new URL("./fixtures/unref.js", import.meta.url)
  );
  await t.notThrowsAsync(
    execute(process.execPath, [fixture], { timeout: 5000 })
  );
});

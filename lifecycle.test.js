import { execFile } from "node:child_process";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "ava";
import abortTimer from "./index.js";

const execute = promisify(execFile);

test.serial("clearing an inactive timer leaves a reused handle alone", (t) => {
  const { setTimeout, clearTimeout } = globalThis;
  let callback;
  globalThis.setTimeout = (run) => {
    callback = run;
    return 7;
  };
  globalThis.clearTimeout = () => {
    callback = undefined;
  };

  try {
    const cleared = abortTimer(100);
    cleared.clear();
    const active = abortTimer(100);
    cleared.clear();
    const fire = callback;
    callback = undefined;
    fire?.();
    t.true(active.signal.aborted);

    const next = abortTimer(100);
    active[Symbol.dispose]();
    callback?.();
    t.true(next.signal.aborted);
  } finally {
    globalThis.setTimeout = setTimeout;
    globalThis.clearTimeout = clearTimeout;
  }
});

test.serial("reset after abort does not schedule another timer", (t) => {
  const { setTimeout, clearTimeout } = globalThis;
  let callback;
  let scheduled = 0;
  globalThis.setTimeout = (run) => {
    scheduled += 1;
    callback = run;
    return 8;
  };
  globalThis.clearTimeout = () => undefined;

  try {
    const timer = abortTimer(100);
    t.is(scheduled, 1);
    const fire = callback;
    callback = undefined;
    fire();
    t.true(timer.signal.aborted);

    timer.reset();
    t.is(scheduled, 1);
    t.throws(() => timer.reset(0), { instanceOf: TypeError });
    t.is(scheduled, 1);
  } finally {
    globalThis.setTimeout = setTimeout;
    globalThis.clearTimeout = clearTimeout;
  }
});

test("active initial and reset timers do not keep a Node process alive", async (t) => {
  const fixture = fileURLToPath(
    new URL("./fixtures/unref.js", import.meta.url)
  );
  await t.notThrowsAsync(
    execute(process.execPath, [fixture], { timeout: 5000 })
  );
});

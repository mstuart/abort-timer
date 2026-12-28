<div align="center">
  <img
    src="docs/assets/logo.svg"
    alt="abort-timer — Create an AbortSignal that aborts after a timeout, with reset and clear"
    width="720"
  >
</div>

<p align="center">
  <strong
    >Create an AbortSignal that aborts after a timeout, with reset and
    clear</strong
  >
</p>

<p align="center">
  <a href="https://github.com/mstuart/abort-timer/actions/workflows/main.yml"
    ><img
      src="https://github.com/mstuart/abort-timer/actions/workflows/main.yml/badge.svg"
      alt="CI"
    ></a
  >
  <a href="LICENSE"
    ><img
      src="https://img.shields.io/badge/license-MIT-blue.svg"
      alt="License: MIT"
    ></a
  >
  <a href="https://www.npmjs.com/package/abort-timer"
    ><img src="https://img.shields.io/npm/v/abort-timer?label=npm" alt="npm"></a
  >
  <a href="https://deepwiki.com/mstuart/abort-timer"
    ><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a
  >
  <a href="https://socket.dev/npm/package/abort-timer"
    ><img
      src="https://socket.dev/api/badge/npm/package/abort-timer"
      alt="Socket"
    ></a
  >
  <img
    src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg"
    alt="Node 20+"
  >
</p>

---

## Install

```sh
npm install abort-timer
```

## Usage

```js
import abortTimer from "abort-timer";

const { signal, clear } = abortTimer(5000);

const response = await fetch("https://example.com", { signal });
clear();
```

### Reset the timer

```js
import abortTimer from "abort-timer";

const { signal, reset } = abortTimer(5000);

// Extend the deadline by another 5 seconds
reset();

// Or set a new duration
reset(10_000);
```

### Using `Symbol.dispose`

```js
import abortTimer from "abort-timer";

{
  using timer = abortTimer(5000);
  await fetch("https://example.com", { signal: timer.signal });
}
// Timer is automatically cleared when leaving the block
```

## API

### abortTimer(milliseconds)

Returns an object with `signal`, `reset`, `clear`, and `Symbol.dispose`.

In Node.js, the underlying timeout is unreferenced both initially and after
`reset()`, so an active timer alone does not keep the process running.

#### milliseconds

Type: `number`

The timeout duration in milliseconds. Must be a positive finite number no greater than 2,147,483,647. Larger durations throw a `RangeError` instead of overflowing to an immediate timeout.

### Return value

#### signal

Type: `AbortSignal`

The abort signal. Pass this to any API that accepts an `AbortSignal`.

#### reset(milliseconds?)

Reset the timer. Optionally provide a new duration in milliseconds. Defaults to the most recently configured duration. The same duration limits apply as when creating the timer.

You can restart a cleared timer with `reset()`. Once the signal is aborted, `reset()` leaves it aborted and does not schedule another timeout. Create a new timer for another operation.

#### clear()

Clear the timer without aborting the signal.

### TimeoutError

The error class used when the signal is aborted due to timeout. Has `name` set to `'TimeoutError'`.

## Related

- [is-runtime](https://github.com/mstuart/is-runtime) - Detect the current JavaScript runtime environment

## License

MIT

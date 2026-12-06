/**
Error thrown when the timer expires.
*/
export class TimeoutError extends Error {
  readonly name: "TimeoutError";
}

export interface AbortTimer {
  /**
	Clear the timer without aborting the signal.
	*/
  clear: () => void;

  /**
	Reset the timer. Optionally provide a new duration in milliseconds.
	A cleared timer can be restarted, but an aborted signal cannot be reused.

	@param milliseconds - New timeout duration. Defaults to the most recently configured duration.
	*/
  reset: (milliseconds?: number) => void;
  /**
	The abort signal. Pass this to any API that accepts an `AbortSignal`.
	*/
  readonly signal: AbortSignal;

  [Symbol.dispose]: () => void;
}

/**
Create an AbortSignal that aborts after a timeout, with reset and clear.
In Node.js, the timeout does not keep the process running by itself.

@param milliseconds - A positive finite timeout duration, at most 2147483647 milliseconds.
@returns An object with the abort signal, reset, and clear functions.

@example
```
import abortTimer from 'abort-timer';

const {signal, clear} = abortTimer(5000);

const response = await fetch('https://example.com', {signal});
clear();
```
*/
export default function abortTimer(milliseconds: number): AbortTimer;

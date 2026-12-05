import { expectError, expectType } from "tsd";
import type { AbortTimer } from "./index.js";
import abortTimer, { TimeoutError } from "./index.js";

const timer = abortTimer(1000);

expectType<AbortTimer>(timer);
expectType<AbortSignal>(timer.signal);
expectType<void>(timer.reset());
expectType<void>(timer.reset(2000));
expectType<void>(timer.clear());

const error = new TimeoutError();
expectType<TimeoutError>(error);
expectType<"TimeoutError">(error.name);
expectType<TimeoutError>(new TimeoutError("custom", { cause: error }));

expectError(abortTimer());
expectError(abortTimer("string"));

import abortTimer from "../index.js";

abortTimer(60_000);
const timer = abortTimer(60_000);
timer.reset();

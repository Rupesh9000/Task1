import assert from "node:assert/strict";
import { taskSummary } from "./taskSummary.js";

const mixed = [
  { id: "T1", title: "Review", status: "OPEN" },
  { id: "T2", title: "Merge", status: "DONE" },
  { id: "T3", title: "Deploy", status: "OPEN" },
];
const copy = structuredClone(mixed);

assert.deepEqual(taskSummary(mixed), { open: 2, done: 1, total: 3 });
assert.deepEqual(taskSummary([]), { open: 0, done: 0, total: 0 });
assert.deepEqual(
  taskSummary([
    { id: "T1", title: "Review", status: "DONE" },
    { id: "T2", title: "Merge", status: "DONE" },
  ]),
  { open: 0, done: 2, total: 2 }
);
assert.deepEqual(mixed, copy); // input not mutated

console.log("All tests passed");

import test from "node:test";
import assert from "node:assert";
import { calculateScore } from "../src/services/scoreService.js";

const now = new Date("2026-12-23");
const bill = (due, paid) => ({ dueDate: new Date(due), paidDate: paid ? new Date(paid) : null });

test("no payments gives no score", () => {
  assert.strictEqual(calculateScore([], now).score, null);
});

test("late and overdue bills lower the score", () => {
  const bills = [bill("2026-12-01", "2026-12-01"), bill("2026-12-01", "2026-12-05"), bill("2026-12-10")];
  assert.strictEqual(calculateScore(bills, now).score, 33);
});

test("unpaid bill not yet due is ignored", () => {
  assert.strictEqual(calculateScore([bill("2026-12-30")], now).counted, 0);
});

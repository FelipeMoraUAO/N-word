import test from "node:test";
import assert from "node:assert/strict";
import { colombiaDay, pickRouletteOption, redeemReward, rouletteOptions } from "../src/lib/roulette.js";

test("the ten outcomes have the configured probabilities", () => {
  const counts = Array(10).fill(0);
  for (let ticket = 0; ticket < 1000; ticket++) counts[pickRouletteOption((ticket + 0.5) / 1000)]++;
  assert.deepEqual(counts, rouletteOptions.map(option => option.weight));
  assert.equal(pickRouletteOption(0), 0);
  assert.equal(pickRouletteOption(1 - Number.EPSILON), 9);
});

test("daily eligibility changes at midnight in Colombia", () => {
  assert.equal(colombiaDay(new Date("2026-11-05T04:59:59Z")), "2026-11-04");
  assert.equal(colombiaDay(new Date("2026-11-05T05:00:00Z")), "2026-11-05");
});

test("redemption consumes only one reward and preserves its receipt on repeat", () => {
  const rewards = [{ id: "a", index: 0, redeemedAt: null }, { id: "b", index: 0, redeemedAt: null }];
  const date = new Date("2026-11-05T12:00:00Z");
  const redeemed = redeemReward(rewards, "a", date);
  assert.equal(redeemed[0].redeemedAt, date.toISOString());
  assert.equal(redeemed[1].redeemedAt, null);
  assert.equal(rewards[0].redeemedAt, null);
  assert.deepEqual(redeemReward(redeemed, "a", new Date("2026-11-06T12:00:00Z")), redeemed);
});

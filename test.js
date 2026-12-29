// Developed by Anuz Yadav, https://www.instagram.com/anuzz_yadu
"use strict";
const assert = require("node:assert/strict");
const { test } = require("node:test");
const Patro = require("./engine.js");

const eng = (t) => new Date(Patro.toEnglish(Patro.read(t))).toISOString().slice(0, 10);
test("known dates", () => {
  for (const [b, e] of [["2000-01-01", "1943-04-14"], ["2072-01-12", "2015-04-25"], ["2065-02-15", "2008-05-28"], ["2072-06-03", "2015-09-20"], ["2080-01-01", "2023-04-14"], ["2081-01-01", "2024-04-13"], ["2082-01-01", "2025-04-14"], ["2083-01-01", "2026-04-14"], ["2083-02-15", "2026-05-29"], ["2083-03-06", "2026-06-20"]]) assert.equal(eng(b), e, b);
});
test("every day from 2000 to 2090 goes there and back", () => {
  let t = Date.UTC(1943, 3, 14), n = 0;
  for (let y = 2000; y <= 2090; y++) for (let m = 1; m <= 12; m++) for (let d = 1; d <= Patro.length(y, m); d++, t += 86400000, n++) { if (d < 3 || d > 28) assert.equal(Patro.toEnglish({ y, m, d }), t); assert.deepEqual(Patro.toNepali(t), { y, m, d }); }
  assert.ok(n > 33000);
});
test("every year is possible", () => { for (let y = 2000; y <= 2090; y++) { let s = 0; for (let m = 1; m <= 12; m++) { const l = Patro.length(y, m); assert.ok(l >= 29 && l <= 32); s += l; } assert.ok(s === 365 || s === 366, String(y)); } });
test("reads Nepali digits and refuses wrong dates", () => {
  assert.deepEqual(Patro.read("२०७२/१/१२"), { y: 2072, m: 1, d: 12 });
  for (const [t, m] of [["2072-13-01", /1 to 12/], ["2083-01-32", /has 31 days/], ["1999-01-01", /covers/], ["12-01-2072", /Write year/], ["", /Write year/]]) assert.throws(() => Patro.read(t), m);
  assert.throws(() => Patro.toNepali(Date.UTC(1943, 3, 13)), /before/); assert.throws(() => Patro.toNepali(Date.UTC(2040, 0, 1)), /after/);
});
test("the day changes at midnight in Nepal", () => {
  assert.deepEqual(Patro.today(Date.UTC(2026, 3, 13, 18, 14)).d, Patro.length(2082, 12)); assert.deepEqual(Patro.today(Date.UTC(2026, 3, 13, 18, 15)), { y: 2083, m: 1, d: 1 });
});
test("age", () => {
  const a = (x, y) => Object.values(Patro.between(Patro.read(x), Patro.read(y)));
  assert.deepEqual(a("2055-06-15", "2083-06-15"), [28, 0, 0]); assert.deepEqual(a("2055-06-15", "2083-06-14"), [27, 11, Patro.length(2083, 5) - 1]); assert.throws(() => a("2083-01-02", "2083-01-01"), /still to come/);
});

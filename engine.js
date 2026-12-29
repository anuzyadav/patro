// Patro: Nepali and English dates together
// Developed by Anuz Yadav, https://www.instagram.com/anuzz_yadu
"use strict";

const Patro = (() => {
const FIRST = 2000, LAST = 2090, SURE = 2083, DAY = 86400000;
const START = Date.UTC(1943, 3, 14);
// One group for each year from 2000. Each digit is the length of a month minus 29.
const LENGTHS = (
  "132321110102 223222101011 223321101011 232321110012 132321110102 223222101011 " +
  "223321101011 232321110012 222322011002 223222101011 223321101011 232321110012 " +
  "222322011011 223222101011 223321101011 232321110012 222322011011 223222101011 " +
  "232321101011 232321110102 222322101011 223222101011 232321110011 232321110102 " +
  "222322101011 223222101011 232321110012 132321110102 223222101011 223231101011 " +
  "232321110012 132321110102 223222101011 223321101011 232321110012 132322011002 " +
  "223222101011 223321101011 232321110012 222322011011 223222101011 223321101011 " +
  "232321110012 222322011011 223222101011 232321101011 232321110012 222322101011 " +
  "223222101011 232321110011 232321110102 222322101011 223222101011 232321110011 " +
  "232321110102 223222101011 223231101011 232321110012 132321110102 223222101011 " +
  "223321101011 232321110012 132322010102 223222101011 223321101011 232321110012 " +
  "222322011002 223222101011 223321101011 232321110012 222322011011 223222101011 " +
  "232321101011 232321110012 222322101011 223222101011 232321110011 232321110102 " +
  "222322101011 223222101011 232321110011 232321110102 223222101011 223222101011 " +
  "223221110111 232312110111 132321110111 223222110111 123312110111 132321110111 " +
  "132321110111"
).split(" ").map((y) => [...y].map((d) => Number(d) + 29));
const MONTHS = ["Baisakh", "Jestha", "Ashadh", "Shrawan", "Bhadra", "Ashwin", "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"];
const MAHINA = ["वैशाख", "जेठ", "असार", "साउन", "भदौ", "असोज", "कात्तिक", "मंसिर", "पुस", "माघ", "फागुन", "चैत"];
const digits = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
const plain = (t) => t.replace(/[०-९]/g, (d) => "०१२३४५६७८९".indexOf(d));

const length = (y, m) => LENGTHS[y - FIRST]?.[m - 1];

function check({ y, m, d }) {
  if (y < FIRST || y > LAST) throw new Error(`The table covers ${FIRST} to ${LAST}.`);
  if (m < 1 || m > 12) throw new Error("The month must be 1 to 12.");
  if (d < 1 || d > length(y, m)) throw new Error(`${MONTHS[m - 1]} ${y} has ${length(y, m)} days.`);
}
/** Reads 2072-01-12 or २०७२/१/१२. */
function read(text) {
  const n = /^(\d{4})[-/. ](\d{1,2})[-/. ](\d{1,2})$/.exec(plain(text.trim()));
  if (!n) throw new Error("Write year, month and day, like 2072-01-12.");
  const date = { y: Number(n[1]), m: Number(n[2]), d: Number(n[3]) };
  check(date);
  return date;
}
/** Nepali date to a UTC time at midnight. */
function toEnglish(date) {
  check(date);
  let days = date.d - 1;
  for (let y = FIRST; y < date.y; y++) for (const n of LENGTHS[y - FIRST]) days += n;
  for (let m = 1; m < date.m; m++) days += length(date.y, m);
  return START + days * DAY;
}
function toNepali(time) {
  let days = Math.floor((time - START) / DAY);
  if (days < 0) throw new Error("This is before 14 April 1943, where the table starts.");
  for (let y = FIRST; y <= LAST; y++) for (let m = 1; m <= 12; m++) { if (days < length(y, m)) return { y, m, d: days + 1 }; days -= length(y, m); }
  throw new Error(`This is after ${LAST}, where the table ends.`);
}
/** Whole years, months and days between two Nepali dates. */
function between(a, b) {
  if (toEnglish(b) < toEnglish(a)) throw new Error("This day is still to come.");
  let y = b.y - a.y, m = b.m - a.m, d = b.d - a.d;
  if (d < 0) { m--; const last = b.m === 1 ? length(b.y - 1, 12) : length(b.y, b.m - 1); d = Math.max(0, last - a.d) + b.d; }
  if (m < 0) { m += 12; y--; }
  return { y, m, d };
}
/** Today in Nepal, wherever the computer is. Nepal is 5 hours 45 minutes ahead of UTC. */
const today = (now = Date.now()) => toNepali(now + 5.75 * 3600000);
return { FIRST, LAST, SURE, MONTHS, MAHINA, digits, read, length, toEnglish, toNepali, between, today };
})();

if (typeof module === "object") module.exports = Patro;

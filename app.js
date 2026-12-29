// Developed by Anuz Yadav, https://www.instagram.com/anuzz_yadu
"use strict";

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const now = Patro.today();
let picked = now, view = { y: now.y, m: now.m };
const english = (t, more = {}) => new Date(t).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric", ...more });
const nepali = (d) => `${d.d} ${Patro.MONTHS[d.m - 1]} ${d.y}`;
const same = (a, b) => a.y === b.y && a.m === b.m && a.d === b.d;

function render() {
  const { y, m } = view, start = Patro.toEnglish({ y, m, d: 1 }), many = Patro.length(y, m), before = new Date(start).getUTCDay();
  $("month").textContent = `${Patro.MAHINA[m - 1]} ${Patro.digits(y)}`;
  $("back").disabled = y === Patro.FIRST && m === 1;
  $("next").disabled = y === Patro.LAST && m === 12;
  const cells = [...Array.from({ length: before }, () => el("td")), ...Array.from({ length: many }, (_, i) => {
    const d = { y, m, d: i + 1 }, t = new Date(start + i * 86400000), day = t.getUTCDate();
    const b = el("button", { type: "button", className: `${same(d, now) ? "today" : ""} ${same(d, picked) ? "on" : ""}`, ariaLabel: `${nepali(d)}, ${english(+t)}` },
      el("b", { textContent: Patro.digits(i + 1) }), el("small", { textContent: day === 1 || i === 0 ? `${day} ${t.toLocaleDateString("en", { month: "short", timeZone: "UTC" })}` : day }));
    b.addEventListener("click", () => { picked = d; render(); });
    return el("td", {}, b);
  })];
  const rows = [el("tr", {}, ...WEEK.map((w) => el("th", { textContent: w })))];
  while (cells.length) { const r = cells.splice(0, 7); while (r.length < 7) r.push(el("td")); rows.push(el("tr", {}, ...r)); }
  $("days").replaceChildren(...rows);
  $("big").textContent = Patro.digits(picked.d);
  $("full").textContent = `${Patro.MAHINA[picked.m - 1]} ${Patro.digits(picked.y)}\n${nepali(picked)}\n${english(Patro.toEnglish(picked), { weekday: "long" })}`;
  $("mark").textContent = picked.y > Patro.SURE ? "This is an estimate. Published tables disagree for this year." : "";
}
function go(step) { let m = view.m + step, { y } = view; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } view = { y, m }; render(); }
$("back").addEventListener("click", () => go(-1));
$("next").addEventListener("click", () => go(1));
$("now").addEventListener("click", () => { picked = now; view = { y: now.y, m: now.m }; render(); });

const estimate = (y) => (y > Patro.SURE ? " (estimate)" : "");
/** Joins a box to its answer. Mistakes are shown in the same place. */
function answer(box, out, make) {
  $(box).addEventListener("input", () => { try { $(out).textContent = $(box).value ? make($(box).value) : ""; } catch (error) { $(out).textContent = error.message; } });
}
answer("bs", "bsout", (v) => { const d = Patro.read(v); return english(Patro.toEnglish(d), { weekday: "long" }) + estimate(d.y); });
answer("ad", "adout", (v) => { const d = Patro.toNepali(Date.parse(`${v}T00:00Z`)); return nepali(d) + estimate(d.y); });
answer("born", "age", (v) => { const a = Patro.between(Patro.read(v), now); return `${a.y} years, ${a.m} months and ${a.d} days old`; });
render();

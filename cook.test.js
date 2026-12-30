const assert = require("assert"), { scaleText: s, findTimers: t, clock, alarmWave } = require("./cook.js");
const eq = assert.deepStrictEqual;
eq(s("225 g butter, softened", 2), "450 g butter, softened");
eq(s("75 ml water", .5), "38 ml water");
eq(s("1/2 tsp salt", 3), "1 1/2 tsp salt");
eq(s("270 g flour (2 1/4 cups)", 2), "540 g flour (4 1/2 cups)");
eq(s("4–5 eggs", 2), "8–10 eggs");
eq(s("1 egg + 1 egg yolk, room temperature", 2), "2 eggs + 2 egg yolks, room temperature");
eq(s("2 large eggs", .5), "1 large egg");
eq(s("1–2 pieces of ginger, halved", .5), "1/2–1 piece of ginger, halved");
eq(s("Zest of 2 lemons", .5), "Zest of 1 lemon");
eq(s("100 g 70% chocolate, in 2 cm chunks", 2), "200 g 70% chocolate, in 2 cm chunks");
eq(s("1 Tbsp lemon zest", 3), "3 Tbsp lemon zest");
eq(s("300 g beef, 15–20% fat, in 1.5–2 cm cubes", 2), "600 g beef, 15–20% fat, in 1.5–2 cm cubes");
eq(s("Pinch of salt", 3), "Pinch of salt");
eq(t("Bake 10–12 minutes, then rest 1 hour, 10 minutes more").map((x) => x.secs), [600, 3600]);
eq(t("Keeps 2 weeks at 180°C"), []);
eq([clock(599.2), clock(3661), clock(-1)], ["10:00", "1:01:01", "0:00"]);
const loud = Array.from({ length: 1400 }, (_, i) => Math.abs(alarmWave(i / 1000)));
assert(Math.max(...loud) > 0.5 && Math.max(...loud) <= 1);
global.window = {}; require("./recipes.js");
const R = window.RECIPES, cats = ["Breakfast", "Baking", "Soups", "Mains", "Sides", "Sauces & Basics"];
eq(new Set(R.map((r) => r.id)).size, R.length);
for (const r of R) {
  assert(cats.includes(r.category), r.id);
  for (const k of ["title", "time", "yield", "intro"]) assert(r[k], r.id + " " + k);
  assert(r.ingredients.length && r.steps.length && require("fs").existsSync(__dirname + "/" + r.img), r.id);
}
console.log("ok,", R.length, "recipes");

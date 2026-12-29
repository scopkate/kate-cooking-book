# Kate Cooking Book

Live site: https://scopkate.github.io/kate-cooking-book/ (publishes itself from `main`)

- `recipes.js`: all recipes, one entry each
- `img/`: one photo per recipe
- `cook.js`: ingredient scaling and cook-mode timers
- `index.html`: the page itself
- `sw.js`, `manifest.json`, `icon-*.png`: home-screen app and offline copy. New recipes are saved offline automatically. A new code file must be added to `CORE` in `sw.js`.

## Add a recipe from screenshots

1. Copy the shape of an existing entry in `recipes.js`: `id`, `title` (short, English), `original` (optional Hebrew, Russian or other name), `category`, `time`, `yield`, `intro` (one sentence), `ingredients`, `steps`, `source` (optional), `img`.
2. `category` is one of: Breakfast, Baking, Soups, Mains, Sides, Sauces & Basics.
3. Ingredients in g/ml. A converted cup amount stays in brackets: `145 g almond flour (1 1/2 cups)`. Small spoon amounts stay as Tbsp/tsp. Start with the number, because scaling reads it.
4. Write times as `10–12 minutes`, because cook mode turns them into timers.
5. Never guess an unreadable or missing amount. Ask Kate.
6. Save the photo as `img/<id>.jpg`, about 1200 px wide.
7. Run `node cook.test.js`, then push to `main`.

## Photo style

Hyper-realistic food photography. Prompt for an image generator:

> Hyper-realistic professional food photograph of [DISH], homemade look, on a simple ceramic plate or in its cooking dish. Soft natural window light, shallow depth of field, crisp texture detail, warm true-to-life colours. Neutral stone, light wood or linen background with a few of the recipe's own ingredients around it. Dish fills most of the frame, centred, slightly raised camera angle. Landscape 3:2. No text, no people, no hands, no logos.

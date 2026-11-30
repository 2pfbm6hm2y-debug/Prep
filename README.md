# Prep

A home-screen app for planning meal-prep lunches for two people with different portion sizes.

Built around this flow: log what you buy at the supermarket, put it away, then prep lunches from your inventory.

- **Stats**: Today shows each person's lunch against their own budget, calorie and protein goals (set in Settings). Switch to 4 weeks, 3 months or a year for averages, a lunch-by-lunch chart and grocery spending.
- **Shop**: a basket you fill as you shop. Search an ingredient (or add a new one), enter the grams and price paid, then put everything away in the fridge, freezer or pantry.
- **Inventory**: every purchase is its own batch with its use-by date and what you paid. Move some to the freezer, fix amounts, or write off spoiled food (all or part of a batch, or every expired item in one tap). Write-offs show in Stats at what you paid.
- **Prep**: build a lunch from your inventory with each person's amounts. "Use all" fills in the rest of an ingredient. Saving takes the amounts out of your inventory. Start from a recipe or a past lunch, and save any lunch as a recipe.
- **Ingredients**: what you last paid, price history per ingredient, calories, protein and units like cups and tbsp.

Lunch costs use first-expiring, first-out: a lunch takes from the batch that expires soonest (oldest first when tied), and is costed at what you paid for those batches.

Everything is stored on the phone (localStorage). Use Settings > Export backup now and then.

## Put it on your phone

1. Create a new GitHub repo (e.g. `prep`) and upload all the files in this folder to the root. Everything is in one folder, so this works from an iPhone too.
2. In the repo: Settings > Pages > Deploy from a branch > `main` / root.
3. Open the Pages URL in Safari, tap Share > Add to Home Screen.

## Updating

After changing `index.html`, bump `VERSION` in `sw.js` (e.g. `prep-v2`) so phones fetch the new version. It updates on the next launch after that.

## Notes

- Prices and calories are seeded with typical estimates (calories per 100 g raw). Enter what you actually paid when you shop and costs stay accurate.

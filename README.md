# Health Hub

A one-page dashboard for tracking weight, calories, exercise, habits and health numbers.

- `index.html` is the page. It reads everything from `data.json`.
- `data.json` is your data. Edit it in GitHub to add entries or set goals.

## Updating your data

- **Goals:** In `data.json`, under `profile`, set `goalWeightKg`, `goalDate`, `calorieTarget` and `proteinTargetG`.
- **Quick log:** Add entries on the page. They are saved in your browser only, until you click **Copy updated data.json** and paste the result over `data.json` in GitHub.
- **Food library:** Search your saved foods on the page and tick one to add it to the chosen date and meal (**+1** adds another serving). Add new foods with the form, or find them on Open Food Facts by name or barcode (the **Scan barcode** button appears in Chrome on Android). New foods are saved in your browser until you copy `data.json` back to GitHub.
- **From Lose It:** Export your data and ask Claude to convert it into `data.json` entries.

## Rules

- Workouts shorter than 10 minutes are never included (filtered on import and on the page).

## Entry formats

```json
"weights":  [{ "date": "2026-12-12", "kg": 123 }]
"food":     [{ "date": "2026-12-12", "calories": 2100, "protein": 140 }]
"exercise": [{ "date": "2026-12-12", "type": "Walk", "minutes": 30 }]
"vitals":   [{ "date": "2026-12-12", "systolic": 120, "diastolic": 80, "restingHR": 62, "waistCm": 110 }]
"foodLibrary": [{ "id": "milk-2pct-cup", "name": "2% milk", "serving": "1 cup (250 ml)", "calories": 130, "protein": 9, "carbs": 12, "fat": 5 }]
"habits":   { "list": ["..."], "log": { "2026-12-12": ["Logged all food"] } }
```

Note: this repo and its GitHub Pages site are public.

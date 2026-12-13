# Health Hub

A one-page dashboard for tracking weight, calories, exercise, habits and health numbers.

- `index.html` is the page. It reads everything from `data.json`.
- `data.json` is your data. Edit it in GitHub to add entries or set goals.

## Updating your data

- **Goals:** In `data.json`, under `profile`, set `goalWeightKg`, `goalDate`, `calorieTarget` and `proteinTargetG`.
- **Quick log:** Add entries on the page. They are saved in your browser only, until you click **Copy updated data.json** and paste the result over `data.json` in GitHub.
- **From Lose It:** Export your data and ask Claude to convert it into `data.json` entries.

## Rules

- Workouts shorter than 10 minutes are never included (filtered on import and on the page).

## Entry formats

```json
"weights":  [{ "date": "2026-12-12", "kg": 123 }]
"food":     [{ "date": "2026-12-12", "calories": 2100, "protein": 140 }]
"exercise": [{ "date": "2026-12-12", "type": "Walk", "minutes": 30 }]
"vitals":   [{ "date": "2026-12-12", "systolic": 120, "diastolic": 80, "restingHR": 62, "waistCm": 110 }]
"habits":   { "list": ["..."], "log": { "2026-12-12": ["Logged all food"] } }
```

Note: this repo and its GitHub Pages site are public.

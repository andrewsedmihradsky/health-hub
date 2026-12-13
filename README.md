# Health Hub

A one-page dashboard for tracking weight, calories, exercise, habits and health numbers.

- `index.html` is the page. It reads everything from `data.json`.
- `data.json` is your data. Edit it in GitHub to add entries or set goals.

## Updating your data

- **Goals:** In `data.json`, under `profile`, set `goalWeightKg`, `goalDate`, `calorieTarget` and `proteinTargetG`.
- **Quick log:** Add entries on the page. They are saved in your browser only, until you click **Copy updated data.json** and paste the result over `data.json` in GitHub.
- **Food library:** Search your saved foods on the page and tick one to add it to the chosen date and meal (**+1** adds another serving). New foods are added by telling Claude in chat what you ate (text or photos); Claude adds them to `data.json`.
- **From Lose It:** Export your data and ask Claude to convert it into `data.json` entries.

- **Sleep:** Send Claude a screenshot of the Zepp sleep screen in the Health Hub chat; Claude adds the night to `daily` (dated by the morning you woke up).

- **Strength workouts:** Workout plans live in `workouts.json` (gym and home kettlebell, 30–40 min). Tap **Send to phone** to get a QR code or share link, or **Follow along** to open `workout.html`, which has set tick boxes and a rest timer.

- **Staying On Track box:** fade alarm (last 7 days of food logging, weigh-ins, workouts and habit days vs targets), the monthly challenge (`challenges` in `data.json`: month, title, metric, target; metrics: foodDays, workouts, rides, strength, exerciseMin, weighIns, stepDays, proteinDays, calorieDays, dryDays, fastDays), trend weight change, the latest Sunday check-in (`checkins`: date, text) and if-then plans (`ifThen`: if, then). Never shows actual weight; the trend weight chart is in the bottom weight section.

## Rules

- Colour coding uses a colour-blind-safe palette (Okabe-Ito): blue = good / goal hit, red-orange (vermillion) = not yet. Steps bars turn blue at 10,000+.

- Workouts shorter than 10 minutes are never included (filtered on import and on the page).

## Entry formats

```json
"weights":  [{ "date": "2026-12-12", "kg": 123 }]
"food":     [{ "date": "2026-12-12", "calories": 2100, "protein": 140 }]
"exercise": [{ "date": "2026-12-12", "type": "Walk", "minutes": 30 }]
"vitals":   [{ "date": "2026-12-12", "systolic": 120, "diastolic": 80, "restingHR": 62, "waistCm": 110 }]
"foodLibrary": [{ "id": "milk-2pct-cup", "name": "2% milk", "serving": "1 cup (250 ml)", "calories": 130, "protein": 9, "carbs": 12, "fat": 5 }]
"daily":    [{ "date": "2026-12-13", "sleepMin": 333, "deepMin": 37, "remMin": 89, "awakeMin": 54, "wakeups": 12, "bedtime": "00:47", "wakeTime": "07:14", "regularity": 89, "sleepScore": 51, "hrv": 45, "sleepTags": ["Ate late"], "wakeMood": "Sleepy" }]
"habits":   { "list": ["..."], "log": { "2026-12-12": ["Logged all food"] } }
```

Note: this repo and its GitHub Pages site are public.

# Variant badges

Small icons in the top-right corner of a Workshop cover image. They show at a glance which variants of a map exist in the Workshop item.

| Badge | Key | Variant | Border |
| :---: | :--- | :--- | :--- |
| <img src="./images/badges/badge_day_512.png" width="48"> | `day` | Day, the default version | yellow |
| <img src="./images/badges/badge_rain_512.png" width="48"> | `rain` | Rain during the day | blue |
| <img src="./images/badges/badge_night_512.png" width="48"> | `night` | Clear night | purple |
| <img src="./images/badges/badge_night_rain_512.png" width="48"> | `night_rain` | Rainy night | blue-purple |
| <img src="./images/badges/badge_winter_512.png" width="48"> | `winter` | Winter, snow | ice blue |
| <img src="./images/badges/badge_xmas_512.png" width="48"> | `xmas` | Christmas edition | red |
| <img src="./images/badges/badge_night_xmas_512.png" width="48"> | `night_xmas` | Christmas edition at night | red |
| <img src="./images/badges/badge_halloween_512.png" width="48"> | `halloween` | Halloween edition | orange |
| <img src="./images/badges/badge_easter_512.png" width="48"> | `easter` | Easter edition | green |
| <img src="./images/badges/badge_lunar_new_year_512.png" width="48"> | `lunar_new_year` | Lunar New Year edition | gold |
| <img src="./images/badges/badge_classic_512.png" width="48"> | `classic` | Classic edition, a remake true to the original CS 1.6 map ("1.6" on a CRT screen) | teal |

## Rules

- **One badge per map variant.** The background gives the time of day, the glyph the weather or event: a rainy night can be the `rain` glyph on the night background (`rain:night`).
- **The one exception** is `night_rain`, a combined glyph for a rainy night (night only). It is used for Dust II Long (Night) on the cover.
- **An event wins over the weather.** A snowy Halloween map gets the `halloween` glyph, not `winter`.
- **The default version gets a badge too** (`day`, or `night` for a map that is night by default), so the badges always list every map in the item.
- **Order:** the default version first, then the others in the order they were released.
- **A new event or weather** gets a new glyph in the same style (a simple, bold shape) and a border colour no other badge uses. It automatically has a day and a night version.

## Usage

The badge images (512 px, transparent) are in [`images/badges/`](./images/badges/), for use in an image editor. Files are named `badge_<key>_day_512.png` and `badge_<key>_night_512.png` (`badge_day_512.png` and `badge_night_512.png` for the plain day and night). To stamp them onto a cover image:

```
python3 tools/variant_badges.py stamp cover.png cover_badges.png day,night_rain
```

A badge is written as `key` (day) or `key:night` (night).

Each badge is 7.5 % of the cover's width by default, so they stay readable in the small Workshop preview without covering much of the picture. Use `--scale 0.09` (or any other share) to change it. To regenerate the images after changing a badge:

```
python3 tools/variant_badges.py icons docs/images/badges
```

## Used by

| Map | Badges |
| :--- | :--- |
| `de_dust2_long` | `day`, `night_rain` |

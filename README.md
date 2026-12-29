# Patro पात्रो

[![tests](https://github.com/anuzyadav/patro/actions/workflows/tests.yml/badge.svg)](https://github.com/anuzyadav/patro/actions/workflows/tests.yml)

See the Nepali month with English dates, and change any date from one calendar to the other.

**[Open it in your browser](https://anuzyadav.github.io/patro/)**

[![Patro: Nepali and English dates together](preview.jpg)](https://anuzyadav.github.io/patro/)

You can also download it and double-click `index.html`. Nothing to install, and it works offline. There is also a [PDF guide](Guide.pdf).

## How to use it

1. The page opens at today. Use the arrows to change the month.
2. Press any day to see its full date in both calendars.
3. Type a Nepali or an English date below to change it to the other.
4. Type a birth date in the last box to see the age in Nepali years, months and days.

## How it works

The logic is in [`engine.js`](engine.js), apart from the page, with no libraries.

- Nepali months have 29 to 32 days and follow the sun, so no simple formula exists. The app uses a table of month lengths.
- 1 Baisakh 2000 was 14 April 1943. From there the app counts days.
- The table for 2000 to 2083 was compared with three open data sets. They agree on every year except 2062, where two of the three agree and are used.

## What it cannot do

- For 2084 and later, published tables disagree. Those dates are marked as estimates and can be wrong by a day.
- It covers 2000 to 2090 BS. It has no festivals, tithi or public holidays.

## Tests

```
npm test
```

## Credits

Month lengths were compared between nepali-date-converter (MIT), nepali-datetime (MIT) and @remotemerge/nepali-date-converter (Apache 2.0).

Fonts: Vesper Libre, Mukta, SIL Open Font License 1.1.

Developed by [Anuz Yadav](https://www.instagram.com/anuzz_yadu/). MIT licence.

WORLD ATLAS — Offline country encyclopedia
==========================================

WHAT'S INCLUDED
- 232 country and territory records bundled locally.
- Seven continent filters, country search, sorting and progressive loading.
- A dedicated profile page for each record.
- Persian and English interface, dark/light themes, responsive layout.
- Animated globe treatment, floating elements, subtle particle network,
  scroll progress, card tilt, reveal transitions and animated profile panels.
- No external API, font, map tile or CDN is needed for the core experience.

COUNTRY PROFILE FIELDS
The bundled source records provide country/territory name, official name,
native name, ISO identifiers, flag emoji, continent, subregion, capital,
population estimate, area, language codes, currency codes, calling codes,
time zones, approximate geographic coordinates and neighbouring ISO codes.
The profile also derives population density and hemisphere when the required
source values exist. Language and currency codes are rendered as localized
names using the browser's built-in Intl.DisplayNames support.

DATA QUALITY NOTES
This is an offline reference atlas, not a live statistical service. Population
and area values can be older than the latest official estimates. Some territories
or special-status records have incomplete fields. Missing values are shown as
"Not recorded" / "ثبت نشده" rather than guessed. GDP, current heads of state,
religion breakdowns, national holidays, climate normals and tourist attractions
are not included in this bundled dataset and are not fabricated.

HOW TO RUN
1. Extract the ZIP file.
2. Open index.html in a modern browser.
3. If your browser restricts local files, open the folder in VS Code and use
   the Live Server extension. The data itself still works offline.

NOTE
The Google Maps button on a country profile opens an external website and needs
an internet connection. All country search, profile fields, filters and local
navigation work without internet.


LIVE DATA & FLAGS
- Country cards and country profiles display official flag images when an internet connection is available; bundled flag emoji remain as an offline fallback.
- The site attempts to refresh population, area, capital, languages, currencies, time zones, borders and other available fields from REST Countries every 6 hours.
- Use the Refresh data button to request an immediate update. Latest successful data is cached in the browser.
- Offline mode continues to use the bundled dataset. Live updates and remote flag images require internet access; updates are not guaranteed every second because official country statistics are not published continuously.

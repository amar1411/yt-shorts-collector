# YT Shorts Collector

Chrome extension that collects AI-made YouTube Shorts, previews them in the current tab and exports the links to Excel.

## Brief
An improved Shorts collector. Collects Shorts by keywords, hashtags or queries, checks that each one is available, plays each short in the same tab so you can keep or remove it, and exports the links to Excel. Uses the Link Finder's filter rules.

## Features
- Same-tab playback and live preview with Keep / Remove buttons
- Excel export (no Google Doc needed)
- Filters: speech, cartoon, voice-only, never-list, channel block and cooldown, duplicate logic
- Availability check before export; multi-language keyword support
- Side panel UI

## Installation
1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. Pin the extension and open it from the toolbar.

## Usage
1. Log in to the required platforms in Chrome yourself.
2. Enter your keywords or links (and the date range where needed).
3. Run the tool and export the results to Excel.

## Tech Stack
Chrome Extension (Manifest V3), JavaScript, HTML, CSS, SheetJS-style Excel export.

## Disclaimer
Use only on accounts you own and in line with each platform's terms of service. No login details, API keys or collected data are stored in this repository.

---
Made by Amar

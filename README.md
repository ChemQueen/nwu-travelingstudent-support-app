# nwu-travelingstudent-support-app
Final Project for RIZE COMPS VII Web Dev


# Traveling Prairie Wolf: Campus Life Super App

Live site: https://chemqueen.github.io/nwu-travelingstudent-support-app/
Repository: https://github.com/ChemQueen/nwu-travelingstudent-support-app

## Project Description and Purpose
- What the app is, in 2-3 sentences.
- Who it's for (NWU students who travel for athletics or events).
- The problem it solves: what a student has to do before a trip,
  and what each page handles.

## Technologies Used
- HTML5, CSS3, Bootstrap 5.3.9, JavaScript (no frameworks)
- localStorage to share trip info between pages
- APIs (name each one, say what it does, and note that none need a key):
  - Open-Meteo Geocoding API: turns the destination text into coordinates and a time zone
  - Open-Meteo Forecast API: hourly weather for the event date
  - OpenStreetMap embed: destination map
- GitHub Pages for hosting

## Features and How to Use Them
Write these in the order a student would use them.
### 1. Home: Your Trip
- What the student enters, and what "Trip saved!" means.
### 2. Absence Emails
- What fields the student fills in, how the draft updates, how Copy works.
### 3. Destination Weather
- What shows (morning, afternoon, evening, map) and for which date.
### 4. Key Dates and Deadlines
- Which dates appear (any event overlapping the trip), and the
  "Date Updated" line.
### What students see if something is missing
- No trip saved, destination not found, weather unavailable.

## Setup and Deployment
### Run locally
- How to get the files and open the site (note which method you used
  and whether the Copy button works that way).
### Deploy to GitHub Pages
- The steps you followed: repository settings, branch, folder, how
  long it took, and how you checked the live site.
### File structure
- A short tree: index.html, the other three pages, css/, js/, images/.

## Accessibility and Responsive Design
- Semantic elements used, alt text, form labels, contrast fix,
  and how you tested (Lighthouse, WAVE, keyboard only).
- Breakpoints you tested: desktop, tablet, phone, and what changes.

## Feedback Review (Unit 12 MVP and Unit 13 Code Review)
Write one row per item. Use your own words for "What I changed".

| Feedback | Source | What I changed | Where |
|---|---|---|---|
| Show an error message if weather does not load | Peer review | | script.js, getForecast() |
| Let students enter different locations | Peer review | | script.js, geocoding request |
| Improve responsive design | Instructor | | style.css, @media rule; Key Dates table |
| Improve API integration | Instructor | | |
| Reduce repeated code in getForecast() | My own question | (changed it, or listed under Future Improvements) | |
| CSS organization and Bootstrap rows and gutters | My own question | | |

Dec 6th Feedback checklist:
FeedbackSourceStatusError message if weather doesn't loadHalbert, your questionOpen (brief item 1)Enter different locationsHalbertDone (geocoding)Improve responsive designBrentOpen (items 2 and 4)Improve API integrationBrentDone in part, finished by item 1Repeated lines in getForecast()Your questionOptionalCSS organizationYour questionDone in part, finished by comments in item 5


## Testing
- Browsers and devices you tried, and the cases you ran
  (trip saved, cleared storage, empty field, misspelled destination,
  Dec 8-10 and Dec 14-16 key-date tests).

## Known Limitations
- What the app does not do (for example, the forecast only covers
  dates the API supports, and key dates are typed in by hand).

## Future Improvements
- Items you put on hold: countdown to departure, dark/light toggle,
  Key Dates filter, temperature chart.
- Plus any others: date formatting, a "clear trip" button,
  one email per class.

## Credits
- Open-Meteo, OpenStreetMap, Bootstrap, NWU logo images
  (say whose they are and that you're using them for coursework).

# Traveling Prairie Wolf: Campus Life Super App
Final Project for RIZE COMPS VII Web Dev

Live site: https://chemqueen.github.io/nwu-travelingstudent-support-app/
Repository: https://github.com/ChemQueen/nwu-travelingstudent-support-app


## Project Description and Purpose
Traveling Prairie Wolf is a travel planning app that helps NWU students plan, communicate, and act responsibly as they prepare for upcoming travel. It is intended for use by student athletes, performers, or any student traveling for university-related events. A student enters trip information once, it is saved in the browser, and that information is used to draft absence emails for instructors, provide a weather forecast and map for the day of the event, and identify campus dates and deadlines that fall during the trip.


## Technologies Used
- HTML5, CSS3, Bootstrap 5.3.9 (loaded from a CDN), JavaScript
- `localStorage` to share trip info between pages
- APIs:
  - Clipboard API (`navigator.clipboard`): Copy button on Absence Emails
  - Open-Meteo Geocoding API: turns the destination text into coordinates 
  - Open-Meteo Forecast API: hourly weather for the event date
  - OpenStreetMap embed: destination map
- Git and GitHub (version control), GitHub Pages for hosting


## Setup and Deployment

### Run locally
1. Download the files from this GitHub repository or clone it.
2. Open the folder in VS Code and start the Live Server extension (click Go Live).
3. The site opens in your browser. Start on the Home page and enter a trip first. The other pages need the saved trip to work.
4. You need an internet connection for the weather, the map and Bootstrap.

### Deploy to GitHub Pages
Live site: https://chemqueen.github.io/nwu-travelingstudent-support-app/

This site is hosted on GitHub Pages straight from the `main` branch.
1. Push the project to a GitHub repository.
2. In the repository, go to Settings, then Pages.
3. Set the source to Deploy from a branch, with the branch `main` and the folder `/ (root)`.
4. Save. 
5. Open the live link and test it (I checked it on 12/8/2026).


### File structure

```
nwu-travelingstudent-support-app/ 
├── absence-emails.html 
├── destination-weather.html
├── index.html
├── key-dates-and-deadlines.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── Athletic_Horizontal_Light_RGB.png
│   └── Primary_GoldBlack_RGB.png
└── js/
    └── script.js
```


## Features and How to Use Them

### 1. Home: Your Trip
Enter upcoming trip information: trip name, destination, depart date, return date, and event date. Submit saves them in the browser and "Trip saved!" appears beside the button. The other pages use this information so enter it first.

### 2. Absence Emails
Enter instructor name, class name, make-up plan, and your name. The draft is built from the saved trip information and rewrites as this new information is typed. A blank field shows as a placeholder like [instructor]. Copy puts the draft on the clipboard and shows "Copied!" If the browser refuses, a message tells the student to copy the draft by hand.

### 3. Destination Weather
Using saved event date, the forecast is shown at the destination: 10 a.m., 2 p.m., and 6 p.m. Each time shows the temperature in degrees F and a forecast with the chance of precipitation. A map of the destination sits beside the forecast.

### 4. Key Dates and Deadlines
A table lists every NWU calendar item that overlaps the trip dates, with start date, end date, event, and notes. "Date Updated" under the table shows when the list was last updated.

### What students see if something is missing
-	No trip saved: "Please enter trip info on Home page!" (Absence Emails, Destination Weather, Key Dates)
-	Copy not working: "Copy not available, copy/paste yourself."
-	Network trouble: "Network failure, try again."
-	Destination not found: "Destination not found, try again."
-	Event date out of range: "Event Date must occur within the next two weeks, try again."
-	No key dates during the trip: "No key dates fall during your trip."


## Feedback Review (Unit 12 MVP and Unit 13 Code Review)

| Feedback | Source | What I changed | Where |
|---|---|---|---|
| Show an error message if weather does not load | Peer review | `getForecast()` now has try/catch around both fetches. The student sees a message for network failure, destination not found, or a date out of range. The page no longer stays blank, and the error is logged to the console. | script.js, getForecast() |
| Let students enter different locations | Peer review | A geocoding request turns the typed destination into coordinates, replacing the fixed Omaha coordinates. The map and the forecast both use the result. | script.js, geocoding request |
| Improve responsive design | MVP review | `@media (max-width: 576px)` keeps dates on one line, and `table-responsive` makes the Key Dates table scroll sideways instead of breaking. Tested at phone widths in device mode. | style.css, @media rule; Key Dates table |
| Improve API integration | MVP review | Two chained Open-Meteo requests (geocoding, then forecast), a map embed, and weather codes turned into plain words. Both Open-Meteo requests have their own error handling. | script.js, getForecast() |


## Future Improvements
- **Shorten `getForecast()`.** The morning, afternoon and evening values are read with three nearly identical sets of lines, and the page is updated with three more. A loop over the hours 10, 14 and 18, with the matching elements in a list, would replace them.
- **Shared message styles.** The five message rules in `style.css` (`#email-message`, `#weather-message`, `#key-date-deadline-message`, and the confirmation and copy messages) repeat the same font size and weight. One shared class would shorten the file.




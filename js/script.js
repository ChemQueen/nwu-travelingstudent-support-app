// script.js: shared by all four pages. Each section below runs only on the page that has
// its elements (getElementById returns null elsewhere): the Your Trip form (Home), the absence
// email draft (Absence Emails), the weather forecast (Destination
// Weather), and the key dates table (Key Dates and Deadlines).
const form = document.getElementById("travel-form");

// The form exists only on the Home page, so the if check skips this block on other pages
// (getElementById returns null there). On submit, preventDefault stops the page reload
// so the values can be saved instead.
if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    // Read each field's value and save it in localStorage under a key name.
    // The other three pages read these saved values back using the same keys.
    const tripName = document.getElementById("trip-name").value;
    const destination = document.getElementById("destination").value;
    const departDate = document.getElementById("depart-date").value;
    const returnDate = document.getElementById("return-date").value;
    const eventDate = document.getElementById("event-date").value;
    console.log(tripName, destination, departDate, returnDate, eventDate);
    localStorage.setItem("tripName", tripName);
    localStorage.setItem("destination", destination);
    localStorage.setItem("departDate", departDate);
    localStorage.setItem("returnDate", returnDate);
    localStorage.setItem("eventDate", eventDate);
    document.getElementById("confirmation-message").textContent = "Trip saved!"
  })
};

// Builds the absence email text from the saved trip and the four form fields.
// A blank field shows a [placeholder] so the draft always reads as a complete email.
// Runs once on load and again each time the student types.
function updateEmail() {
  emailDraft.textContent = "Dear " + (instructorName.value || "[instructor]") + ","
  + "\n\n" + "I will be traveling for " + tripName + " to "  + destination 
  + " from " + departDate + " through " + returnDate + "."
  + "\n\n" + "Since I will miss your " + (className.value || "[class name]") + 
  " during this time period, I propose the following plan to make up the work I will miss: "
  + "\n\n" + (makeupPlan.value || "[make-up plan]") + "."
  + "\n\n" + "At your earliest convenience, please let me know if you approve of this make-up plan, "
  + "or suggest a plan that you do approve."
  + "\n\n" + "Sincerely," 
  + "\n" + (yourName.value || "[your name]")
}

// Saved trip values from localStorage, and the Absence Emails page elements.
// On other pages the elements do not exist, so these are null and the code below skips them.
const classForm = document.getElementById("class-form");
const tripName = localStorage.getItem("tripName");
const destination = localStorage.getItem("destination");
const departDate = localStorage.getItem("departDate");
const returnDate = localStorage.getItem("returnDate");
const instructorName = document.getElementById("instructor-name");
const className = document.getElementById("class-name");
const makeupPlan = document.getElementById("makeup-plan");
const yourName = document.getElementById("your-name");
const emailDraft = document.getElementById("email-draft");
const copyButton = document.getElementById("copy-button");
const copyMessage = document.getElementById("copy-message");

// Absence Emails page: if a trip is saved, show the draft and keep it updated as the student types.
// Copy puts the draft on the clipboard. If the browser refuses, the student is told to copy it by hand.
// With no saved trip, ask the student to go to Home.
if (classForm) {
  if (departDate && returnDate) {
    updateEmail();
    classForm.addEventListener("input", function(event) {
      updateEmail();
    });
    copyButton.addEventListener("click", async function() {
      const text = emailDraft.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copyMessage.textContent="Copied!";
      } catch (error) {
        copyMessage.textContent="Copy not available, copy/paste yourself.";
        console.error(error);
      }
    });
  } else {
    document.getElementById("email-message").textContent = "Please enter trip info on Home page!"
  }
};

// Destination Weather page: finds the destination's coordinates, shows the map, then shows the
// event day forecast. It stops with a message for the student if the network fails,
// the destination is not found, or the event date is outside the forecast range.
async function getForecast() {
  const urlLocation = "https://geocoding-api.open-meteo.com/v1/search?name=" 
  + encodeURIComponent(chosenLocation) + "&count=1&language=en&format=json"
  
  console.log(urlLocation)

  // Looks up the destination's coordinates and time zone with the Open-Meteo geocoding API.
  // data1 is declared outside the try so the code below can still read it.
  // The catch handles network failures and server errors (the response.ok check throws on those).
  // A destination with no match comes back as a normal response with no results,
  // so the check after this block handles that case.
  let data1;
  try {
    const response1 = await fetch(urlLocation); // fails if the network drops (ERR_CONNECTION_RESET)
    if (!response1.ok) {
      throw new Error("Server answered with status " + response1.status); // server responds with 500 server error
    }
    data1 = await response1.json(); // fails if the response body is not valid JSON
  } catch (error) {
    document.getElementById("weather-message").textContent = "Network failure, try again.";
    console.error(error);
    return;
  }

  // const response1 = await fetch(urlLocation);
  // const data1 = await response1.json();

  
  if (!data1.results) {
    document.getElementById("weather-message").textContent = ("Destination not found, try again.");
    return;
  }

  const locationLatitude = data1.results[0].latitude;
  const locationLongitude = data1.results[0].longitude;
  const mapLeft = locationLongitude - 0.05;
  const mapRight = locationLongitude + 0.05;
  const mapBottom = locationLatitude - 0.05;
  const mapTop = locationLatitude + 0.05;
  const urlMap = "https://www.openstreetmap.org/export/embed.html?bbox=" 
  + mapLeft + "," + mapBottom + "," + mapRight + "," + mapTop 
  + "&layer=mapnik&marker=" + locationLatitude + "," + locationLongitude
  eventMap.src = urlMap;
  const timeZone = data1.results[0].timezone;
  
  console.log(locationLatitude);
  console.log(locationLongitude);
  console.log(timeZone);
  
  const urlWeather = "https://api.open-meteo.com/v1/forecast?latitude=" 
  + locationLatitude + "&longitude=" + locationLongitude 
  + "&hourly=temperature_2m,precipitation_probability,precipitation,weather_code&timezone=" 
  + timeZone + "&temperature_unit=fahrenheit&start_date=" + chosenDate + "&end_date=" + chosenDate

  console.log(urlWeather);

  // Requests hourly temperatures from the Open-Meteo forecast API (no key needed).
  // The URL sets the location, Fahrenheit units, and the timezone so the hours 
  // match local time instead of GMT.
  // The date comes from localStorage. await pauses until the response arrives.

  // Unlike the geocoding request above, this one does not check response.ok.
  // A date outside the allowed range comes back as status 400 with a JSON body
  // ("error": true) and no hourly data. Throwing on the status would show the
  // student "Network failure," so the body is read instead and the hourly check
  // below shows the date message. The catch handles only real network or JSON failures.
  let data2;
  try {
    const response2 = await fetch(urlWeather); // fails if the network drops (ERR_CONNECTION_RESET)
    data2 = await response2.json(); // fails if the response body is not valid JSON
  } catch (error) {
    document.getElementById("weather-message").textContent = "Network failure, try again.";
    console.error(error);
    return;
  }

  // const response2 = await fetch(urlWeather);
  // const data2 = await response2.json();

  if (!data2.hourly) {
    document.getElementById("weather-message").textContent = ("Event Date must occur within the next two weeks, try again.");
    return;
  }

  console.log(data2.hourly);
  // hourly.temperature_2m holds one value per hour starting at midnight local time,
  // so the index is the hour of the day: 10 = 10 a.m., 14 = 2 p.m., 18 = 6 p.m.
  const amForecastTemp = data2.hourly.temperature_2m[10];
  const amPrecipProb = data2.hourly.precipitation_probability[10];
  // const amPrecip = data2.hourly.precipitation[10];
  const amWeather = data2.hourly.weather_code[10];
  const midForecastTemp = data2.hourly.temperature_2m[14];
  const midPrecipProb = data2.hourly.precipitation_probability[14];
  // const midPrecip = data2.hourly.precipitation[14];
  const midWeather = data2.hourly.weather_code[14];
  const pmForecastTemp = data2.hourly.temperature_2m[18];
  const pmPrecipProb = data2.hourly.precipitation_probability[18];
  // const pmPrecip = data2.hourly.precipitation[18];
  const pmWeather = data2.hourly.weather_code[18];
  console.log(amForecastTemp, amPrecipProb, amWeather);
  console.log(midForecastTemp, midPrecipProb, midWeather);
  console.log(pmForecastTemp, pmPrecipProb, pmWeather);

  // Show the temperature and forecast text for morning, afternoon and evening.
  amTemp.textContent = "Temperature: " + amForecastTemp + " °F";
  amForecast.textContent = "Forecast: " + weather_code[amWeather] + " with " + amPrecipProb + "% chance of precipitation.";
  midTemp.textContent = "Temperature: " + midForecastTemp + " °F" 
  midForecast.textContent = "Forecast: " + weather_code[midWeather] + " with " + midPrecipProb + "% chance of precipitation."; 
  pmTemp.textContent = "Temperature: " + pmForecastTemp + " °F";
  pmForecast.textContent = "Forecast: " + weather_code[pmWeather] + " with " + pmPrecipProb + "% chance of precipitation."; 
}

// Saved event date and destination, and the Destination Weather page elements (null elsewhere).
const chosenDate = localStorage.getItem("eventDate");
const chosenLocation = localStorage.getItem("destination");
const eventMap = document.getElementById("event-map");
const amTemp = document.getElementById("morning-temp");
const amForecast = document.getElementById("morning-forecast");
const midTemp = document.getElementById("afternoon-temp");
const midForecast = document.getElementById("afternoon-forecast");
const pmTemp = document.getElementById("evening-temp");
const pmForecast = document.getElementById("evening-forecast");

// Open-Meteo reports weather as a numeric code. This table turns each code into plain words.
const weather_code = {
	"0": "Clear sky",
	"1": "Mainly clear",
	"2": "Partly cloudy",
	"3": "Overcast",
	"45": "Fog",
	"48": "Depositing rime fog",
	"51": "Light drizzle",
	"53": "Moderate drizzle",
	"55": "Dense drizzle",
	"56": "Light freezing drizzle",
	"57": "Dense freezing drizzle",
	"61": "Slight rain",
	"63": "Moderate rain",
	"65": "Heavy rain",
	"66": "Light freezing rain",
	"67": "Heavy freezing rain",
	"71": "Slight snowfall",
	"73": "Moderate snowfall",
	"75": "Heavy snowfall",
	"77": "Snow grains",
	"80": "Slight rain showers",
	"81": "Moderate rain showers",
	"82": "Violent rain showers",
	"85": "Slight snow showers",
	"86": "Heavy snow showers",
	"95": "Thunderstorm",
	"96": "Thunderstorm with slight hail",
	"97": "Heavy thunderstorm",
	"99": "Thunderstorm with heavy hail"
};

// Destination Weather page: with a saved event date, show the heading and start the forecast
// request. The heading shows what the student typed, even if the lookup then fails.
// With no saved trip, ask the student to go to Home.
if (amForecast) {
  if (chosenDate) {
    document.getElementById("event-date-location").textContent = chosenDate + " " + chosenLocation + " Weather";
    getForecast();
  } else {
    document.getElementById("weather-message").textContent = "Please enter trip info on Home page!"
  }
};

// Shows each key date that overlaps the trip, one table row per date. A date overlaps if it
// starts on or before the return date and ends on or after the departure date. ISO dates
// (yyyy-mm-dd) compare correctly as text. The date cells get the no-wrap class (see style.css).
function showKeyDates() {
  const tripKeyDates = keyDates.filter(function(item) {
    return item.startDate <= returnDate && item.endDate >= departDate
  });
  if (tripKeyDates.length === 0) {
    keyDateDeadlineMessage.textContent = "No key dates fall during your trip."
    return
  } 
  for (const item of tripKeyDates) {
    const itemRow = document.createElement("tr");
    const itemStartDate = document.createElement("td");
    itemStartDate.classList.add("no-wrap");
    const itemEndDate = document.createElement("td");
    itemEndDate.classList.add("no-wrap");
    const itemEvent = document.createElement("td");
    const itemNotes = document.createElement("td");
    itemStartDate.textContent = item.startDate;
    itemEndDate.textContent = item.endDate;
    itemEvent.textContent = item.event;
    itemNotes.textContent = item.notes;
    itemRow.appendChild(itemStartDate);
    itemRow.appendChild(itemEndDate);
    itemRow.appendChild(itemEvent);
    itemRow.appendChild(itemNotes);
    keyDateDeadlineBody.appendChild(itemRow);
  }
}

// Key dates from the NWU academic calendar, typed in by hand.
// Update this list and dateUpdated when the calendar changes.
const keyDates = [
  {startDate: "2026-12-07", endDate: "2026-12-11", event: "Culmination Week", notes: "Last week of the 26/FA term, no exams, only project presentations and practicum exams administered this week."},
  {startDate: "2026-12-14", endDate: "2026-12-17", event: "Finals Week", notes: "Finals Exams are scheduled for Dec 14 thru Dec 17"},
  {startDate: "2026-12-14", endDate: "2026-12-14", event: "Winter Term Begins", notes: "5-week term runs Dec 14, 2026 thru Jan 15, 2027"},
  {startDate: "2026-12-15", endDate: "2026-12-15", event: "Winter Term Add/Drop Deadline", notes: "After this deadline passes, it is only possible to withdraw from a course."},
  {startDate: "2026-12-23", endDate: "2027-01-01", event: "NWU closed thru Jan 1, 2027", notes: ""},
  {startDate: "2027-01-01", endDate: "2027-01-01", event: "Winter Term Withdrawal Deadline", notes: ""},
];

const dateUpdated = "2026-12-04";
const keyDateDeadlineMessage = document.getElementById("key-date-deadline-message");
const keyDateDeadlineBody = document.getElementById("key-date-deadline-body");
const dateUpdatedMessage = document.getElementById("date-updated-message");

// Key Dates page: show when the list was last updated, then the table for the saved trip.
// With no saved trip, ask the student to go to Home.
if (keyDateDeadlineBody) {
  dateUpdatedMessage.textContent = "Date Updated: " + dateUpdated;
  if (departDate && returnDate) {
    showKeyDates();
  } else {
    document.getElementById("key-date-deadline-message").textContent = "Please enter trip info on Home page!"
  }
};
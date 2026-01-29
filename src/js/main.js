let dropdown_country = document.getElementById('global-country');
const details = document.getElementById('dashboard-country-info-section');
const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const longweekend = document.getElementById('lw-content');
const city = document.getElementById('global-city');
const year = document.getElementById('global-year');
const searchbtn = document.getElementById('global-search-btn');
const holidays = document.getElementById('holidays-content');
const temp_top = document.querySelector('.weather-hero-main');
const grid_weather = document.querySelector('.weather-details-grid');
const daily_temp = document.getElementsByClassName('hourly-scroll');
const forecast_list = document.getElementsByClassName('forecast-list');


navItems.forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    navItems.forEach(i => i.classList.remove("active"));
    views.forEach(v => v.style.display = "none");
    item.classList.add("active");
    const viewName = item.dataset.view;
    document.getElementById(`${viewName}-view`).style.display = "block";
  });
});





async function getcountryData() {
  try {
    const response = await fetch('https://date.nager.at/api/v3/AvailableCountries');
    const data = await response.json();
    displaycountryData(data);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
getcountryData();
/*async function getCitiesData(countryName) {
  try {
    const response = await fetch(
      "https://countriesnow.space/api/v0.1/countries/cities",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          country: countryName
        })
      }
    );

    const data = await response.json();
    console.log(data);

    displayCityData(data.data);
  } catch (error) {
    console.error(error);
  }
}*/
const topCities = {
  Egypt: ["Cairo", "Alexandria", "Giza"],
  France: ["Paris", "Lyon", "Marseille"],
  USA: ["New York", "Los Angeles", "Chicago"],
  Japan: ["Tokyo", "Osaka", "Kyoto"],
  Brazil: ["Rio de Janeiro", "São Paulo", "Brasilia"]

};

function displayCityData(cities) {
  city.innerHTML = "<option>Select City</option>";

  cities.forEach(cityName => {
    const option = document.createElement("option");
    option.value = cityName;
    option.textContent = cityName;
    city.appendChild(option);
  });
}
async function getFlag80(countryCode) {
  try {
    return `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;
  } catch (error) {
    console.error(error);
  }
}

async function getCountryData(countryCode) {
  try {
    const res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
    const data = await res.json();
    return data[0];
  } catch (error) {
    console.error(error);
  }
}

async function displaychoosencountry(countryCode) {
  const countryData = await getCountryData(countryCode);
  const flagURL = await getFlag80(countryCode);
  const city = document.getElementById('global-city');
  const cityselected = city.value;

  let cartona = `
    <div class="selected-flag">
      <img id="selected-country-flag" src="${flagURL}" alt="${countryData.name.common}">
    </div>
    <div class="selected-info">
      <span class="selected-country-name">${countryData.name.common}</span>
      <span class="selected-city-name">• ${cityselected}</span>
    </div>
    <button class="clear-selection-btn" id="clear-selection-btn">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  document.getElementById('selected-destination').innerHTML = cartona;
}

dropdown_country.addEventListener("change", async () => {
  const countryCode = dropdown_country.value;
  const countryMap = { EG: "Egypt", FR: "France", US: "USA", JP: "Japan", BR: "Brazil" };
  const countryName = countryMap[countryCode];
  
  const cities = topCities[countryName] || [];
  displayCityData(cities);

  await displaychoosencountry(countryCode);
});


function getFlagEmoji(code) {
  return code
    .toUpperCase()
    .replace(/./g, c =>
      String.fromCodePoint(127397 + c.charCodeAt())
    );
}

function displaycountryData(countries) {
 
  

  countries.forEach(c => {
    const option = document.createElement("option");
    option.value = c.countryCode; 
    option.textContent = `${getFlagEmoji(c.countryCode)} ${c.name} (${c.countryCode})`;
    dropdown_country.appendChild(option);
  });
}

/*function displaycountryData(countries) {
  const container = document.getElementById("country-dropdown");
  const hiddenInput = document.getElementById("global-country");
  container.innerHTML = "";

  countries.forEach(c => {
    const div = document.createElement("div");
    div.className = "custom-select-option";
    div.dataset.value = c.countryCode;

    div.innerHTML = `
      <img src="https://flagcdn.com/w40/${c.countryCode.toLowerCase()}.png">
      <span class="country-name">${c.name}</span>
      <span class="country-code">${c.countryCode}</span>
    `;

    div.onclick = () => {
      hiddenInput.value = c.countryCode;
      console.log("Selected country:", c.countryCode);
    };

    container.appendChild(div);
  });
}*/


function displaydatils(resullt) {

  let bordersHTML = "";
  if (resullt[0].borders) {
    resullt[0].borders.forEach(border => {
      bordersHTML += `<span class="extra-tag border-tag">${border}</span>`;
    });
  }

  let cartona = `
    <div class="section-header">
      <h2><i class="fa-solid fa-flag"></i> Country Information</h2>
    </div>

    <div id="dashboard-country-info" class="dashboard-country-info">
      <div class="dashboard-country-header">
        <img src="${resullt[0].flags.png}" alt="${resullt[0].flags.alt}" class="dashboard-country-flag">
        <div class="dashboard-country-title">
          <h3>${resullt[0].name.common}</h3>
          <p class="official-name">${resullt[0].name.official}</p>
          <span class="region"><i class="fa-solid fa-location-dot"></i> ${resullt[0].region} • ${resullt[0].subregion}</span>
        </div>
      </div>

      <div class="dashboard-local-time">
        <div class="local-time-display">
          <i class="fa-solid fa-clock"></i>
          <span class="local-time-value" id="country-local-time">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })} </span>
          <span class="local-time-zone">${resullt[0].timezones[0]}</span>
        </div>
      </div>

      <div class="dashboard-country-grid">
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-building-columns"></i>
          <span class="label">Capital</span>
          <span class="value">${resullt[0].capital ? resullt[0].capital[0] : 'N/A'}</span>
        </div>

        <div class="dashboard-country-detail">
          <i class="fa-solid fa-users"></i>
          <span class="label">Population</span>
          <span class="value">${resullt[0].population.toLocaleString()}</span>
        </div>

        <div class="dashboard-country-detail">
          <i class="fa-solid fa-ruler-combined"></i>
          <span class="label">Area</span>
          <span class="value">${resullt[0].area} km²</span>
        </div>

        <div class="dashboard-country-detail">
          <i class="fa-solid fa-globe"></i>
          <span class="label">Continent</span>
          <span class="value">${resullt[0].continents[0]}</span>
        </div>

        <div class="dashboard-country-detail">
          <i class="fa-solid fa-phone"></i>
          <span class="label">Calling Code</span>
          <span class="value">${resullt[0].idd.root}${resullt[0].idd.suffixes[0]}</span>
        </div>

        <div class="dashboard-country-detail">
          <i class="fa-solid fa-car"></i>
          <span class="label">Driving Side</span>
          <span class="value">${resullt[0].car.side}</span>
        </div>

        <div class="dashboard-country-detail">
          <i class="fa-solid fa-calendar-week"></i>
          <span class="label">Week Starts</span>
          <span class="value">${resullt[0].startOfWeek}</span>
        </div>
      </div>

      <div class="dashboard-country-extras">
        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-coins"></i> Currency</h4>
          <div class="extra-tags">
            <span class="extra-tag">
              ${resullt[0].currencies.EGP ? resullt[0].currencies.EGP.name : 'N/A'} (EGP ${resullt[0].currencies.EGP ? resullt[0].currencies.EGP.symbol : ''})
            </span>
          </div>
        </div>

        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-language"></i> Languages</h4>
          <div class="extra-tags">
            <span class="extra-tag">${resullt[0].languages.ara ? resullt[0].languages.ara : 'N/A'}</span>
          </div>
        </div>

        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
          <div class="extra-tags">
            ${bordersHTML}
          </div>
        </div>
      </div>

      <div class="dashboard-country-actions">
        <a href="${resullt[0].maps.googleMaps}" target="_blank" class="btn-map-link">
          <i class="fa-solid fa-map"></i> View on Google Maps
        </a>
      </div>
    </div>
  `;

  details.innerHTML = cartona;
}


async function displayholidaysData(selectedYearValue, selectedCountryCode) {
  try {
    const response = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${selectedYearValue}/${selectedCountryCode}`);
    const data = await response.json();
    console.log(data);
    holidaysdetails(data);
  } catch (error) {
    console.error(error);
  }
}
function holidaysdetails(data) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let cartona = '';
  document.getElementById('stat-holidays').textContent=data.length;
  data.forEach(holiday => {
    const date = new Date(holiday.date);
    const weakday = date.toLocaleDateString('en-US', { weekday: 'long' });
    const day = date.getDate();
    const month = months[date.getMonth()];

    cartona += `
       <div class="holiday-card">
              <div class="holiday-card-header">
                <div class="holiday-date-box"><span class="day">${day}</span><span class="month">${month}</span></div>
                <button 
        class="holiday-action-btn js-add-plan"
        data-plan-type="holiday"
        data-plan-data="${encodeURIComponent(JSON.stringify(holiday))}">
        <i class="fa-regular fa-heart"></i>
      </button>
              </div>
              <h3>${holiday.localName}</h3>
              <p class="holiday-name">${holiday.name}</p>
              <div class="holiday-card-footer">
                <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${weakday}</span>
                <span class="holiday-type-badge">${holiday.types[0]}</span>
              </div>
            </div>
    `;
  });
  holidays.innerHTML = cartona;

}
async function getlongweekends(selectedYearValue, selectedCountryCode) {
  try {
    const response = await fetch(`https://date.nager.at/api/v3/LongWeekend/${selectedYearValue}/${selectedCountryCode}`);
    const data = await response.json();
    console.log(data);
    longweekendetails(data);
  } catch (error) {
    console.error(error);
  }
}
function longweekendetails(data) {
  let cartona = '';
  data.forEach(lw => {
    const date1 = new Date(lw.startDate);
    const date2 = new Date(lw.endDate);
    const day1 = date1.getDate();
    const month1 = date1.toLocaleDateString('en-US', { month: 'short' });
    const day2 = date2.getDate();
    const month2 = date2.toLocaleDateString('en-US', { month: 'short' });
    const year = date1.getFullYear();
    const daysArray = [];
    for (let d = new Date(date1); d <= date2; d.setDate(d.getDate() + 1)) {
      daysArray.push(new Date(d));
    }
    const text = lw.needBridgeDay == false
      ? 'No extra days off needed!'
      : 'Requires taking a bridge day off';
    const state = lw.needBridgeDay == false ? 'success' : 'warning';
    let days = '';
    daysArray.forEach(day => {
      const weekday = day.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = day.getDate();
      days += ` <div class="lw-day"><span class="name">${weekday}</span><span class="num">${dayNum}</span></div>`;
    });
    cartona += ` <div class="lw-card">
              <div class="lw-card-header">
                <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${lw.dayCount} Days</span>
                <button 
        class="holiday-action-btn js-add-plan"
        data-plan-type="longweekend"
        data-plan-data="${encodeURIComponent(JSON.stringify(lw))}">
        <i class="fa-regular fa-heart"></i>
      </button>
              </div>
              <h3>Long Weekend #1</h3>
              <div class="lw-dates"><i class="fa-regular fa-calendar"></i>  ${day1} ${month1}, ${year} - ${day2} ${month2}, ${year}</div>
              <div class="lw-info-box ${state}"><i class="fa-solid fa-check-circle"></i>${text}</div>
              <div class="lw-days-visual">
                ${days}    
              </div>
            </div>
    `;

  })
  longweekend.innerHTML = cartona;
}
async function getweather(latitude, longitude) {
  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`);
    const data = await response.json();
    console.log(data);
    displayweather(data);

  }
  catch (error) {
    console.error(error);
  }


} function displayweather(data) {
  temp_top.innerHTML = `<div class="weather-hero-left">
                  <div class="weather-hero-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="weather-hero-temp">
                    <span class="temp-value">${data.current.temperature_2m}</span>
                    <span class="temp-unit">°C</span>
                  </div>
                </div>
                <div class="weather-hero-right">
                  <div class="weather-condition">${getWeatherText(data.current.weather_code)}</div>
                  <div class="weather-feels">Feels like ${data.current.apparent_temperature}°C</div>
                  <div class="weather-high-low">
                    <span class="high"><i class="fa-solid fa-arrow-up"></i> ${data.daily.temperature_2m_max[0]}°</span>
                    <span class="low"><i class="fa-solid fa-arrow-down"></i> ${data.daily.temperature_2m_min[0]}°</span>
                  </div>
                </div>`;
  grid_weather.innerHTML = ` <div class="weather-detail-card">
                <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Humidity</span>
                  <span class="detail-value">${data.current.relative_humidity_2m}%</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value">${data.current.wind_speed_10m} km/h</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value">${data.current.uv_index}</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value">${data.daily.precipitation_probability_max[0]}%</span>
                </div>
              </div>
  `
  let cartona = "";
  for (let i = 0; i < 24; i++) {

    const date = new Date(data.hourly.time[i]);
    const hourNum = date.getHours();
    const nowHour = new Date().getHours();

    const hourLabel =
      hourNum === nowHour ? "Now" :
        date.toLocaleTimeString("en-US", { hour: "numeric" });
    const icon = getWeatherIcon(data.hourly.weather_code[i]);
    cartona += `<div class="hourly-item ${hourNum === nowHour ? "now" : ""}">
                  <span class="hourly-time">${hourLabel}</span>
                  <div class="hourly-icon"><i class="fa-solid ${icon}"></i></div>
                  <span class="hourly-temp">${Math.round(data.hourly.temperature_2m[i])}°</span>
                </div>`
  }
  daily_temp[0].innerHTML = cartona;
  let cartona1 = "";

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  for (let i = 0; i < 7; i++) {
    const date = new Date(data.daily.time[i]);

    const dayName =
      i === 0 ? "Today" : days[date.getDay()];

    const dayDate = date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });

    const maxTemp = Math.round(data.daily.temperature_2m_max[i]);
    const minTemp = Math.round(data.daily.temperature_2m_min[i]);

    const icon = getWeatherIcon(data.daily.weather_code[i]);

    cartona1 += `
    <div class="forecast-day ${i === 0 ? "today" : ""}">
      <div class="forecast-day-name">
        <span class="day-label">${dayName}</span>
        <span class="day-date">${dayDate}</span>
      </div>

      <div class="forecast-icon">
        <i class="fa-solid ${icon}"></i>
      </div>

      <div class="forecast-temps">
        <span class="temp-max">${maxTemp}°</span>
        <span class="temp-min">${minTemp}°</span>
      </div>
    </div>
  `;
  }

  forecast_list[0].innerHTML = cartona1;


}
function getWeatherText(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Fog";
  if (code <= 55) return "Drizzle";
  if (code <= 65) return "Rain";
  if (code <= 75) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code >= 95) return "Thunderstorm";
  return "Unknown";
}
function getWeatherIcon(code) {
  if (code === 0) return "fa-sun";
  if (code <= 2) return "fa-cloud-sun";
  if (code <= 3) return "fa-cloud";
  if (code >= 51 && code <= 67) return "fa-cloud-rain";
  if (code >= 71 && code <= 77) return "fa-snowflake";
  if (code >= 95) return "fa-bolt";
  return "fa-cloud";
}



// events but not work beacuse of that i dont know solution of it
//(Access to fetch at 'https://app.ticketmaster.com/discovery/v2/events.json?apikey=mNIr3KNsjy4DtJHYGqvyuMuGgxBU7ihj&locale=y&city=Cairo&countryCode=EG&size=20' from origin 'http://127.0.0.1:5500' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource. If an opaque response serves your needs, set the request's mode to 'no-cors' to fetch the resource with CORS disabled)

async function getevents(city_event, countryCode) {
  try {
    const apikey = "mNIr3KNsjy4DtJHYGqvyuMuGgxBU7ihj";

    const response = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apikey}&locale=y&city=${city_event}&countryCode=${countryCode}&size=20`
    );

    const data = await response.json();
    console.log(data);
    displayEvents(data);
  } catch (error) {
    console.error(error);
  }
}
function displayEvents(data) {
  const events = data._embedded.events;
  let cartona = '';

  events.forEach(event => {

    const dateStr = event.dates.start.localDate;
    const timeStr = event.dates.start.localTime;
    const startDateTime = new Date(`${dateStr}T${timeStr}`);


    const formattedDate = startDateTime.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    const formattedTime = startDateTime.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric'
    });


    const venue = event._embedded.venues[0];
    const location = venue.name;
    const city = venue.city.name;
    const longLocation = `${location}, ${city}`;
    const imageUrl = event.images[0]?.url || 'https://via.placeholder.com/400x200';
    const category = event.classifications[0]?.segment.name || 'Event';

    cartona += `
      <div class="event-card">
        <div class="event-card-image">
          <img src="${imageUrl}" alt="${event.name}">
          <span class="event-card-category">${category}</span>
          <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
        </div>
        <div class="event-card-body">
          <h3>${event.name}</h3>
          <div class="event-card-info">
            <div><i class="fa-regular fa-calendar"></i> ${formattedDate} at ${formattedTime}</div>
            <div><i class="fa-solid fa-location-dot"></i> ${longLocation}</div>
          </div>
          <div class="event-card-footer">
            <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
            <a href="${event.url}" target="_blank" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById('events-container').innerHTML = cartona;
}


//currancy
async function getcurrancy(selectedCountryCode) {
  try {
    const apikey = 'b5e2faf53263500a4c40befc';
    const response = await fetch(`https://v6.exchangerate-api.com/v6/${apikey}/latest/${selectedCountryCode}`);

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}
async function getCountryCode(currencyCode) {
  const res = await fetch(`https://restcountries.com/v3.1/currency/${currencyCode}`);
  const data = await res.json();
  return data[0].cca2.toLowerCase();
}

async function getFlag(currencyCode) {
  try {
    const countryCode = await getCountryCode(currencyCode);
    const url = `https://flagcdn.com/w40/${countryCode}.png`;
    return url;
  } catch (error) {
    console.error(error);
  }
}

async function getCurrencyName(currencyCode) {
  try {
    const res = await fetch(`https://restcountries.com/v3.1/currency/${currencyCode}`);
    const data = await res.json();
    const country = data[0];
    const currencies = country.currencies;
    return currencies[currencyCode]?.name || currencyCode;
  } catch (error) {
    console.error(error);
    return currencyCode;
  }
}


async function displaycurrancy(data) {
  let cartona = '';
  const rates = Object.entries(data.conversion_rates);

  for (let i = 0; i < 9; i++) {
    const [currencyCode, rate] = rates[i];

    const flagURL = await getFlag(currencyCode);
    const currencyName = await getCurrencyName(currencyCode);

    cartona += `
      <div class="popular-currency-card">
        <img src="${flagURL}" alt="${currencyCode}" class="flag">
        <div class="info">
          <div class="code">${currencyCode}</div>
          <div class="name">${currencyName}</div>
        </div>
        <div class="rate">${rate}</div>
      </div>
    `;
  }

  document.getElementById('popular-currencies').innerHTML = cartona;
}


async function convertcurrency(fromCurrency, toCurrency, amount) {
  try {
    const apikey = 'b5e2faf53263500a4c40befc';

    const response = await fetch(`https://v6.exchangerate-api.com/v6/${apikey}/pair/${fromCurrency}/${toCurrency}/${amount}`);
    const data = await response.json();
    displayconvertedAmount(amount, data);
  } catch (error) {
    console.error(error);
  }

}
function displayconvertedAmount(amount, data) {
  let cartona = `
    <div class="conversion-display">
      <div class="conversion-from">
        <span class="amount">${amount}</span>
        <span class="currency-code">${data.base_code}</span>
      </div>
      <div class="conversion-equals"><i class="fa-solid fa-equals"></i></div>
      <div class="conversion-to">
        <span class="amount">${data.conversion_result}</span>
        <span class="currency-code">${data.target_code}</span>
      </div>
    </div>
    <div class="exchange-rate-info">
      <p>1 ${data.base_code} = ${data.conversion_rate} ${data.target_code}</p>
      <small>Last updated: ${data.time_last_update_utc}</small>
    </div>
  `;

  document.getElementById('currency-result').innerHTML = cartona;
}

document.getElementById('convert-btn').addEventListener('click', async () => {
  const fromCurrency = document.getElementById('currency-from').value.toUpperCase();
  const toCurrency = document.getElementById('currency-to').value.toUpperCase();
  const amount = parseFloat(document.getElementById('currency-amount').value);

  if (!fromCurrency || !toCurrency || isNaN(amount)) {
    alert('Please enter valid currencies and amount');
    return;
  }

  await convertcurrency(fromCurrency, toCurrency, amount);
  const currencyData = await getcurrancy(fromCurrency);
  await displaycurrancy(currencyData);
});

// sun section 
async function getCountryCodelang(code) {
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
  const data = await res.json();
 console.log("sunnnn", data[0].capitalInfo.latlng); //yes work

  return data[0].capitalInfo.latlng;

}

async function sun(code) {
  try {
    const array = await getCountryCodelang(code);
    const lat = array[0];
    const lng = array[1];

  
    const today = new Date().toISOString().split('T')[0];

    const url = `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${today}&formatted=0`;
    
    const res = await fetch(url);
    const data = await res.json();

    console.log(data);
    
displaySun(data)
  } catch (error) {
    console.log('Error fetching sunrise/sunset:', error);
  }
}

function displaySun(data) {
  const sunrise = new Date(data.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  const sunset = new Date(data.sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  const solarNoon = new Date(data.solar_noon).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  const civilDawn = new Date(data.civil_twilight_begin).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  const civilDusk = new Date(data.civil_twilight_end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

  const dayLengthSeconds = data.day_length;
  const dayHours = Math.floor(dayLengthSeconds / 3600);
  const dayMinutes = Math.floor((dayLengthSeconds % 3600) / 60);
  const dayLength = `${dayHours}h ${dayMinutes}m`;

  const dayPercent = ((dayLengthSeconds / 86400) * 100).toFixed(1);


  const darknessSeconds = 86400 - dayLengthSeconds;
  const darkHours = Math.floor(darknessSeconds / 3600);
  const darkMinutes = Math.floor((darknessSeconds % 3600) / 60);
  const darknessLength = `${darkHours}h ${darkMinutes}m`;


  const cartona = `
    <div class="sun-time-card dawn">
      <div class="icon"><i class="fa-solid fa-moon"></i></div>
      <div class="label">Dawn</div>
      <div class="time">${civilDawn}</div>
      <div class="sub-label">Civil Twilight</div>
    </div>
    <div class="sun-time-card sunrise">
      <div class="icon"><i class="fa-solid fa-sun"></i></div>
      <div class="label">Sunrise</div>
      <div class="time">${sunrise}</div>
      <div class="sub-label">Golden Hour Start</div>
    </div>
    <div class="sun-time-card noon">
      <div class="icon"><i class="fa-solid fa-sun"></i></div>
      <div class="label">Solar Noon</div>
      <div class="time">${solarNoon}</div>
      <div class="sub-label">Sun at Highest</div>
    </div>
    <div class="sun-time-card sunset">
      <div class="icon"><i class="fa-solid fa-sun"></i></div>
      <div class="label">Sunset</div>
      <div class="time">${sunset}</div>
      <div class="sub-label">Golden Hour End</div>
    </div>
    <div class="sun-time-card dusk">
      <div class="icon"><i class="fa-solid fa-moon"></i></div>
      <div class="label">Dusk</div>
      <div class="time">${civilDusk}</div>
      <div class="sub-label">Civil Twilight</div>
    </div>
    <div class="sun-time-card daylight">
      <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
      <div class="label">Day Length</div>
      <div class="time">${dayLength}</div>
      <div class="sub-label">Total Daylight</div>
    </div>
  `;

  const cartona2 = `
    <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
    <div class="day-progress">
      <div class="day-progress-bar">
        <div class="day-progress-fill" style="width: ${dayPercent}%"></div>
      </div>
    </div>
    <div class="day-length-stats">
      <div class="day-stat">
        <div class="value">${dayLength}</div>
        <div class="label">Daylight</div>
      </div>
      <div class="day-stat">
        <div class="value">${dayPercent}%</div>
        <div class="label">of 24 Hours</div>
      </div>
      <div class="day-stat">
        <div class="value">${darknessLength}</div>
        <div class="label">Darkness</div>
      </div>
    </div>
  `;

  const sunGrid = document.querySelector('.sun-times-grid');
const dayLengthCard = document.querySelector('.day-length-card');

if (sunGrid && dayLengthCard) {
  sunGrid.innerHTML = cartona;
  dayLengthCard.innerHTML = cartona2;
} else {
  console.warn("Sun elements not found in DOM");
}

}













const currency = document.getElementById('currency-from');

searchbtn.addEventListener('click', async () => {
  const selectedCountryCode = dropdown_country.value;
  const selectedYearValue = year.value;
  const selectedcity = city.value;
  const selectedcurrency = currency.value;
  details.innerHTML = "";


  const resultt = await fetch(`https://restcountries.com/v3.1/alpha/${selectedCountryCode}`);
  const resullt = await resultt.json();
  const latitude = resullt[0].latlng[0];
  const longitude = resullt[0].latlng[1];

  displaydatils(resullt);

  displayholidaysData(selectedYearValue, selectedCountryCode);

  getlongweekends(selectedYearValue, selectedCountryCode);
  getweather(latitude, longitude);
  getevents(selectedcity, selectedCountryCode);
  sun(selectedCountryCode);

});











const addplan = document.getElementById('plans-content');

function createPlanCard(plan) {
  return `
    <div class="plan-card">
      <span class="plan-card-type ${plan.type}">
        ${plan.type === "holiday" ? "Holiday" : "Long Weekend"}
      </span>

      <div class="plan-card-content">
        <h4>${plan.title}</h4>

        <div class="plan-card-details">
          <div>
            <i class="fa-regular fa-calendar"></i>
            ${plan.date}
          </div>
          <div>
            <i class="fa-solid fa-circle-info"></i>
            ${plan.info}
          </div>
        </div>

        <div class="plan-card-actions">
          <button class="btn-plan-remove js-remove-plan" data-plan-id="${plan.id}">
            <i class="fa-solid fa-trash"></i> Remove
          </button>
        </div>
      </div>
    </div>
  `;
}

function mapToPlan(type, item) {
  if (type === "holiday") {
    return {
      id: item.date,
      type: "holiday",
      title: item.localName,
      date: item.date,
      info: item.name
    };
  }

  if (type === "longweekend") {
    return {
      id: item.startDate + "-" + item.endDate,
      type: "longweekend",
      title: `${item.dayCount} Day Long Weekend`,
      date: `${item.startDate} - ${item.endDate}`,
      info: item.needBridgeDay ? "Requires taking a bridge day off" : "No extra days off needed!"
    };
  }
}


function savePlan(type, item) {
  let plans = JSON.parse(localStorage.getItem("plans")) || [];
  const plan = mapToPlan(type, item);


  const exists = plans.some(p => p.id === plan.id && p.type === plan.type);
  if (exists) {
    showToast("Plan already saved!", "info");
    return;
  }

  plans.push(plan);
  localStorage.setItem("plans", JSON.stringify(plans));
  updatePlansCount();
   updateFilterCounts();

  displayPlans();
  showToast("Plan saved successfully!", "success");

  
}

function displayPlans() {
  const plans = JSON.parse(localStorage.getItem('plans')) || [];


  updatePlansCount();

  if (plans.length === 0) {
    addplan.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
        <h3>No Saved Plans Yet</h3>
        <p>Start exploring and save holidays, events, or long weekends you like!</p>
      </div>
    `;
    return;
  }

  let plansHTML = '';
  plans.forEach(plan => {
    plansHTML += createPlanCard(plan);
  });

  addplan.innerHTML = plansHTML;
}

function removePlan(id) {
  let plans = JSON.parse(localStorage.getItem('plans')) || [];
  plans = plans.filter(plan => plan.id !== id);
  localStorage.setItem('plans', JSON.stringify(plans));
  displayPlans();
  updateFilterCounts();
    const btn = document.querySelector(`.js-add-plan[data-plan-id="${id}"]`);
  if (btn) {
    btn.classList.remove('active'); 
  }
  showToast("Plan removed.", "success");



}document.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('.js-remove-plan');
  if (removeBtn) {
    const id = removeBtn.dataset.planId;

  
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger"
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        
        removePlan(id);

        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "The plan has been removed.",
          icon: "success"
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "The plan is safe :)",
          icon: "error"
        });
      }
    });
  }
});

function updatePlansCount() {
  const plans = JSON.parse(localStorage.getItem('plans')) || [];
  const countSpan = document.getElementById('plans-count');
  if (countSpan) {
    countSpan.textContent = plans.length;
    countSpan.classList.toggle('hidden', plans.length === 0);
  }
}


function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> ${message}`;

  container.appendChild(toast);

  // Trigger reflow for animation
  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


document.addEventListener('click', (e) => {

  const addBtn = e.target.closest('.js-add-plan');
  if (addBtn) {
    const type = addBtn.dataset.planType;
    try {

      const data = JSON.parse(decodeURIComponent(addBtn.dataset.planData));
      savePlan(type, data);
    } catch (err) {
      console.error("Error parsing plan data", err);
    }
  }


 
});


document.addEventListener('DOMContentLoaded', () => {
  displayPlans();
  updateFilterCounts();
});
displayPlans();


function clearplans() {
  localStorage.clear();
  displayPlans();
  updatePlansCount();
  updateFilterCounts();

}

function updateFilterCounts() {
  const plans = JSON.parse(localStorage.getItem('plans')) || [];

  document.getElementById('filter-all-count').textContent = plans.length;
  document.getElementById('filter-holiday-count').textContent = plans.filter(p => p.type === 'holiday').length;
  document.getElementById('filter-event-count').textContent = plans.filter(p => p.type === 'event').length;
  document.getElementById('filter-lw-count').textContent = plans.filter(p => p.type === 'longweekend').length;
  document.getElementById('stat-saved').textContent=plans.length;
}

updateFilterCounts();

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.js-add-plan');
  if (addBtn) {
    
    addBtn.classList.toggle('active');
  }
});
document.getElementById('clear-all-plans-btn').addEventListener('click', clearplans);
document.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('.js-remove-plan');
  if (removeBtn) {
    const id = removeBtn.dataset.planId;

  
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger"
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        
        removePlan(id);

        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "The plan has been removed.",
          icon: "success"
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "The plan is safe :)",
          icon: "error"
        });
      }
    });
  }
});

/// i try in bouns but after time become error

/*document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();

    const href = item.getAttribute('href'); 
    const view = href.split('/').pop();

  
    window.history.pushState({}, '', `/index.html/${view}`);

    
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    console.log(`Current URL: ${window.location.href}`);
  });
});*/




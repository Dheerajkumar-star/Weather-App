async function getWeather() {
  const cityInput = document.getElementById("city");
  const resultDiv = document.getElementById("result");
  const city = cityInput.value.trim();
  const apiKey = "1868aaaa2dfbd166dc9f12210a6cee04"; // 👈 Paste your real API key here

  // Check empty input
  if (city === "") {
    resultDiv.innerHTML = "<p style='color:red;'>Please enter a city name.</p>";
    return;
  }

  // Show loading message
  resultDiv.innerHTML = "<p>Loading...</p>";

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    // If API key not activated or wrong
    if (response.status === 401) {
      throw new Error("Invalid API Key or not activated yet.");
    }

    const data = await response.json();

    // If city not found
    if (data.cod !== 200) {
      throw new Error("City not found.");
    }
    function getWeather() {
      alert("Button is working!");
    }

    // Display weather
    resultDiv.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
            <p><strong>Feels Like:</strong> ${data.main.feels_like} °C</p>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        `;
  } catch (error) {
    resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}


    async function weather() {
      const city = document.getElementById('City').value.trim();
      const apiKey = '228b8e0eed4a739ec3987389860dbe64'; // Replace with your actual API key

      if (!city) {
        alert('Please enter a city name.');
        return;
      }

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
          throw new Error('City not found');
        }

        const data = await response.json();
        const temp = data.main.temp;
        const condition = data.weather[0].description;
        const icon = data.weather[0].icon;

        document.getElementById('weather').innerHTML = `
          <h2>Weather in ${city}</h2>
          <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
          <p><strong>Temperature:</strong> ${temp}°C</p>
          <p><strong>Condition:</strong> ${condition}</p>
        `;
      } catch (error) {
        document.getElementById('weather').innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
      }
    }


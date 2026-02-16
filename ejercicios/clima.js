async function getClimaOpenMeteo(ciudad) {
 
  const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&count=1&language=es&format=json`);
  const geoData = await geoRes.json();
  
  if (!geoData.results) return "Ciudad no encontrada";
  const { latitude, longitude, name } = geoData.results[0];

  const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
  const weatherData = await weatherRes.json();
  
  return {
    ciudad: name,
    temp: weatherData.current_weather.temperature,
    viento: weatherData.current_weather.windspeed
  };
}

getClimaOpenMeteo('Armenia').then(resultado => {
  console.log(resultado);
});
export async function fetchWeather(
    city: string
): Promise<{ city: string; temperature: number }> {
    const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}` //buat cari kota di api open meteo
    );

    const geoData = await geoResponse.json(); //ubah hasil jadi json

    if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
    }

    const { latitude, longitude, name } = geoData.results[0]; // ambil data pertama yaitu koordinat kotanya

    const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&temperature_unit=celsius` // ambil data cuaca dari koordinat kota
    );

    const weatherData = await weatherResponse.json(); // ubah hasil jadi json

    return {
        city: name,
        temperature: weatherData.current.temperature_2m, // return hasil akhirnya
    };
}
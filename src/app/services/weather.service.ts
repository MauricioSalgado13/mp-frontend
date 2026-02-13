import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface WeatherData {
  list: Array<{
    dt: number;
    main: {
      temp: number;
      temp_min: number;
      temp_max: number;
      humidity: number;
    };
    weather: Array<{
      main: string;
      description: string;
    }>;
  }>;
  city: {
    name: string;
    country: string;
    coord: {
      lat: number;
      lon: number;
    };
  };
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  // Using Open-Meteo (no API key required)
  private apiUrl = 'https://api.open-meteo.com/v1/forecast';

  constructor(private http: HttpClient) {}

  getWeatherByCoords(lat: number, lon: number): Observable<WeatherData> {
    const url = `${this.apiUrl}?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relativehumidity_2m,weathercode&timezone=UTC`;
    return this.http.get<any>(url).pipe(
      map((res) => {
        // Map Open-Meteo hourly response to the WeatherData interface used by the component
        const times: string[] = res.hourly?.time || [];
        const temps: number[] = res.hourly?.temperature_2m || [];
        const humidities: number[] = res.hourly?.relativehumidity_2m || [];
        const codes: number[] = res.hourly?.weathercode || [];

        const list = times.map((t: string, i: number) => ({
          dt: Math.floor(new Date(t).getTime() / 1000),
          main: {
            temp: temps[i] ?? 0,
            temp_min: temps[i] ?? 0,
            temp_max: temps[i] ?? 0,
            humidity: humidities[i] ?? 0
          },
          weather: [
            {
              main: mapWeatherCode(codes[i]),
              description: ''
            }
          ]
        }));

        const weatherData: WeatherData = {
          list,
          city: {
            name: 'Local',
            country: '',
            coord: { lat, lon }
          }
        };

        return weatherData;
      })
    );
  }

  getNextDayWeather(weatherData: WeatherData): any {
    if (!weatherData || !weatherData.list || weatherData.list.length === 0) {
      return null;
    }

    const now = new Date();
    const tomorrowStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const tomorrowEnd = new Date(tomorrowStart.getTime() + 24 * 60 * 60 * 1000);

    // Collect all forecast entries for tomorrow
    const entries = weatherData.list.filter(entry => {
      const entryDate = new Date(entry.dt * 1000);
      return entryDate >= tomorrowStart && entryDate < tomorrowEnd;
    });

    if (!entries || entries.length === 0) return null;

    const temps = entries.map(e => e.main.temp);
    const tempsMin = entries.map(e => e.main.temp_min);
    const tempsMax = entries.map(e => e.main.temp_max);
    const humidities = entries.map(e => e.main.humidity);

    const temp_min = Math.min(...(tempsMin.length ? tempsMin : temps));
    const temp_max = Math.max(...(tempsMax.length ? tempsMax : temps));
    const avg_humidity = Math.round(humidities.reduce((a, b) => a + b, 0) / humidities.length);

    // Determine most frequent weather main description
    const freq: Record<string, number> = {};
    entries.forEach(e => {
      const key = (e.weather && e.weather[0] && e.weather[0].main) ? e.weather[0].main : 'Unknown';
      freq[key] = (freq[key] || 0) + 1;
    });
    const mostFrequentWeather = Object.keys(freq).reduce((a, b) => (freq[a] >= freq[b] ? a : b));

    return {
      date: tomorrowStart.toISOString().split('T')[0],
      temp_min,
      temp_max,
      avg_humidity,
      weather: mostFrequentWeather,
      hourly: entries
    };
  }
}

function mapWeatherCode(code: number | undefined): string {
  // Simplified mapping for common Open-Meteo weather codes
  const c = code ?? -1;
  if (c === 0) return 'Clear';
  if (c === 1 || c === 2 || c === 3) return 'Partly cloudy';
  if (c >= 45 && c <= 48) return 'Fog';
  if (c >= 51 && c <= 67) return 'Drizzle';
  if (c >= 71 && c <= 77) return 'Snow';
  if (c >= 80 && c <= 82) return 'Rain showers';
  if (c >= 95) return 'Thunderstorm';
  return 'Unknown';
}

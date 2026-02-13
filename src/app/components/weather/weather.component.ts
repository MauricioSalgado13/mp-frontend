import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { WeatherService, WeatherData } from '../../services/weather.service';
import { LocationService, Location } from '../../services/location.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatIconModule, MatSnackBarModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.scss']
})
export class WeatherComponent implements OnInit {
  weatherData: WeatherData | null = null;
  forecast: any = null;
  loading = true;

  constructor(
    private weatherService: WeatherService,
    private locationService: LocationService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadWeather();
  }

  loadWeather(): void {
    const location = this.locationService.getStoredLocation();
    if (!location) {
      this.loading = false;
      this.snackBar.open('Ubicación no disponible', 'Cerrar', { duration: 5000 });
      this.cdr.detectChanges();
      return;
    }

    this.weatherService.getWeatherByCoords(location.latitude, location.longitude).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.forecast = this.weatherService.getNextDayWeather(data);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open('Error al obtener clima', 'Cerrar', { duration: 5000 });
        this.cdr.detectChanges();
      }
    });
  }
}

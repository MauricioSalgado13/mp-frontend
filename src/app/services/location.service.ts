import { Injectable } from '@angular/core';

export interface Location {
  latitude: number;
  longitude: number;
  accuracy: number;
}

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  getLocation(): Promise<Location> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        position => {
          const location: Location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          resolve(location);
        },
        error => reject(error)
      );
    });
  }

  saveLocation(location: Location): void {
    localStorage.setItem('user_location', JSON.stringify(location));
  }

  getStoredLocation(): Location | null {
    const stored = localStorage.getItem('user_location');
    return stored ? JSON.parse(stored) : null;
  }
}

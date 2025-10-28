import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CityService {
  private key = 'savedCities';

  addCity(city: string) {
    let cities = this.getCities();
    if (!cities.includes(city)) {
      cities.push(city);
      localStorage.setItem(this.key, JSON.stringify(cities));
    }
  }

  getCities(): string[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }
}

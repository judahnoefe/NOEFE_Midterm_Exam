import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CityService } from '../services/city.service';
import { WeatherService } from '../services/weather.service';

@Component({
  selector: 'app-saved-cities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './saved-cities.component.html',
  styleUrls: ['./saved-cities.component.css']
})
export class SavedCitiesComponent implements OnInit {
  savedCities: string[] = [];
  weatherList: any[] = [];

  constructor(private cityService: CityService, private weatherService: WeatherService) {}

  ngOnInit() {
    this.savedCities = this.cityService.getCities();
    this.loadWeather();
  }

  loadWeather() {
    this.weatherList = [];
    this.savedCities.forEach((city) => {
      this.weatherService.getWeather(city).subscribe((data) => {
        this.weatherList.push(data);
      });
    });
  }
}

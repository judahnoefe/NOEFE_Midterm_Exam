import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../services/weather.service';
import { CityService } from '../services/city.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  cityName = '';
  weatherData: any = null;

  constructor(private weatherService: WeatherService, private cityService: CityService) {}

  searchCity() {
    if (this.cityName.trim()) {
      this.weatherService.getWeather(this.cityName).subscribe((data) => {
        this.weatherData = data;
      });
    }
  }

  addCity() {
    if (this.cityName.trim()) {
      this.cityService.addCity(this.cityName);
      alert(`${this.cityName} added to saved cities!`);
    }
  }
}

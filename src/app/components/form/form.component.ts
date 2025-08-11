import { Component, OnInit } from '@angular/core';
import { ApiUtilsService } from '../../services/api.utils.service';
import { HttpClient } from '@angular/common/http';
import { AutoComplete } from 'primeng/autocomplete';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-form',
  providers: [HttpClient, ConfirmationService],
  imports: [AutoComplete, FormsModule, CommonModule, ButtonModule, ConfirmDialogModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent implements OnInit {

  items: any
  value: any
  message: string = '';
  saveMessage: string = '';
  savedCities: string[] = []
  weather = {
    description: '',
    temperature: 0,
    windSpeed: 0,
    humidity: 0
  };

  constructor(private apiUtilsService: ApiUtilsService, private confirmationService: ConfirmationService) {

  }

  ngOnInit(): void {
    this.askLocationPermission();
  }

  sendCity(event: any) {
    this.apiUtilsService.searchCity(event.query).subscribe(
      (value) => {
        this.items = value.suggestions.map((suggestion: { data: { city: any } }) => suggestion.data.city);
      },
      (error) => {
        console.log(error.error.message);
      }
    )
  }

  weatherResponse() {
    this.apiUtilsService.getWeather(this.value).subscribe(
      (value) => {
        this.message = '';

        this.weather.description = value.weather[0].description;
        this.weather.temperature = value.main.temp;
        this.weather.windSpeed = value.wind.speed;
        this.weather.humidity = value.main.humidity;
      },
      (error) => {
        if (error.status === 404 || error.status === 400) {
          this.message = 'Данные отсутствуют. Город не найден.';
        } else {
          console.log(error.error.message);
        }
        this.weather = {
          description: '',
          temperature: 0,
          windSpeed: 0,
          humidity: 0
        };
      }
    )
  }

  saveCity(city: string) {
    this.apiUtilsService.getWeather(city).subscribe(
      () => {
        if (!this.savedCities.includes(city)) {
          this.saveMessage = '';
          this.savedCities.push(city);
          localStorage.setItem('cities', JSON.stringify(this.savedCities));
        } else {
          this.saveMessage = 'Город уже добавлен';
        }
      },
      (error) => {
        if (error.status === 404 || error.status === 400) {
          this.saveMessage = 'Город не найден';
        }
      }
    );
  }

  findLocation() {
    this.apiUtilsService.getGeo().subscribe(
      (value) => {
        this.value = value.city
      },
      (error) => {
        console.log(error.error.message)
      }
    )
  }

   askLocationPermission() {
    this.confirmationService.confirm({
      message: 'Разрешить использование вашего местоположения для определения города?',
      header: 'Разрешение на геолокацию',
      icon: 'pi pi-map-marker',
      acceptLabel: 'Да',
      rejectLabel: 'Нет',
      accept: () => {
        this.findLocation();
      },
      reject: () => {
      }
    });
  }
}

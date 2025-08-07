import { Component, OnInit } from '@angular/core';
import { ApiUtilsService } from '../../services/api.utils.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-form',
  standalone: true,
  providers:[HttpClient],
  imports: [],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent implements OnInit {

  constructor(private apiUtilsService:ApiUtilsService){

  }

  ngOnInit(): void {
    this.sendCity()
  }

  sendCity() {
    const city: string = "Крас"
    this.apiUtilsService.searchCity(city).subscribe(
      (value) => {
        // value.suggestions.map((suggestion:any) => console.log(suggestion.data.city))
        value.suggestions.map((suggestion: { data: { city_with_type: any, city: any; }; }) => ({ name: suggestion.data.city_with_type, city: suggestion.data.city }));
      },
      (error) => {

      }
    )
 }
}

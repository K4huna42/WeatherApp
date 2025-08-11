import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment} from '../environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiUtilsService {

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = '4dc854bcedaf63c8e9c7a0d028b20391daba4413'
    if (!token) {
      throw new Error('Token not found');
    }
    return new HttpHeaders().set('Authorization', `Token ${token}`);
  }

  searchCity(query: string,): Observable<any> {
    return this.http.post(`${environment.cityApiUrl}/rs/suggest/address`, {
      query: query,
      from_bound: { value: "city" },
      to_bound: { value: "city" },
    }, { headers: this.getAuthHeaders(), });
  }

  getWeather(city:any): Observable<any> {
    const apiKey:any = '8a1d6789fcbd7cc1f2a06f8aa0a6b2be'
    return this.http.get(`${environment.weatherApiUrl}/weather?q=${city}&appid=${apiKey}&units=metric&lang=ru`)
  }

  getGeo(): Observable<any> {
    const apiGeoKey:any = '9d7775cda5b84c7b869dfeb84c617400'
    return this.http.get(`${environment.geoApiUrl}${apiGeoKey}`)
  }
}

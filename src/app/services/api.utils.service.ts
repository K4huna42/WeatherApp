import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../enviroment';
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
    return this.http.post(`${environment.apiUrl}/rs/suggest/address`, {
      query: query,
      from_bound: { value: "city" },
      to_bound: { value: "city" },
    }, { headers: this.getAuthHeaders(), });
  }
}

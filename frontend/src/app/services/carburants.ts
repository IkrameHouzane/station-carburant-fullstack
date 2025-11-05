import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Carburant {
  id?: number;
  type: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class CarburantsService {
  private apiUrl = 'http://localhost:8080/api/carburants';

  constructor(private http: HttpClient) { }

  getCarburants(): Observable<Carburant[]> {
    return this.http.get<Carburant[]>(this.apiUrl);
  }

  createCarburant(carburant: Carburant): Observable<Carburant> {
    return this.http.post<Carburant>(this.apiUrl, carburant);
  }

  getCarburantById(id: number): Observable<Carburant> {
    return this.http.get<Carburant>(`${this.apiUrl}/${id}`);
  }

  updateCarburant(id: number, carburant: Carburant): Observable<Carburant> {
    return this.http.put<Carburant>(`${this.apiUrl}/${id}`, carburant);
  }

  deleteCarburant(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

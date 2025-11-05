import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface pour représenter une Station
export interface Station {
  id?: number;
  nom: string;
  adresse: string;
  ville: string;
  telephone: string;
}

@Injectable({
  providedIn: 'root'
})
export class StationsService {
  private apiUrl = 'http://localhost:8080/api/stations';

  constructor(private http: HttpClient) { }

  // Récupérer toutes les stations
  getStations(): Observable<Station[]> {
    return this.http.get<Station[]>(this.apiUrl);
  }

  // Créer une nouvelle station
  createStation(station: Station): Observable<Station> {
    return this.http.post<Station>(this.apiUrl, station);
  }

  // Récupérer une station par son ID
  getStationById(id: number): Observable<Station> {
    return this.http.get<Station>(`${this.apiUrl}/${id}`);
  }

  // Modifier une station
  updateStation(id: number, station: Station): Observable<Station> {
    return this.http.put<Station>(`${this.apiUrl}/${id}`, station);
  }

  // Supprimer une station
  deleteStation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

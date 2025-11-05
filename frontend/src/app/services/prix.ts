import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PrixJournalier {
  id?: number;
  prix: number;
  date: string;
  station: {
    id: number;
  };
  carburant: {
    id: number;
  };
}

export interface PrixJournalierDisplay {
  id?: number;
  prix: number;
  date: string;
  stationNom?: string;
  carburantType?: string;
  station: {
    id: number;
  };
  carburant: {
    id: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PrixService {
  private apiUrl = 'http://localhost:8080/api/prix';

  constructor(private http: HttpClient) { }

  getPrix(): Observable<PrixJournalier[]> {
    return this.http.get<PrixJournalier[]>(this.apiUrl);
  }

  createPrix(prix: PrixJournalier): Observable<PrixJournalier> {
    return this.http.post<PrixJournalier>(this.apiUrl, prix);
  }

  getPrixById(id: number): Observable<PrixJournalier> {
    return this.http.get<PrixJournalier>(`${this.apiUrl}/${id}`);
  }

  updatePrix(id: number, prix: PrixJournalier): Observable<PrixJournalier> {
    return this.http.put<PrixJournalier>(`${this.apiUrl}/${id}`, prix);
  }

  deletePrix(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getPrixByStation(stationId: number): Observable<PrixJournalier[]> {
    return this.http.get<PrixJournalier[]>(`${this.apiUrl}/station/${stationId}`);
  }
}

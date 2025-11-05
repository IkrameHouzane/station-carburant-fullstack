import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrixService, PrixJournalier } from '../../services/prix';
import { StationsService, Station } from '../../services/stations';
import { CarburantsService, Carburant } from '../../services/carburants';
import { PrixFormComponent } from '../prix-form/prix-form';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-prix-list',
  imports: [CommonModule, PrixFormComponent],
  templateUrl: './prix-list.html',
  styleUrls: ['./prix-list.css']
})
export class PrixListComponent implements OnInit {
  prixList: any[] = [];
  loading: boolean = false;
  selectedPrix: PrixJournalier | null = null;

  constructor(
    private prixService: PrixService,
    private stationsService: StationsService,
    private carburantsService: CarburantsService
  ) {}

  ngOnInit(): void {
    this.loadPrix();
  }

  loadPrix(): void {
    this.loading = true;
    this.selectedPrix = null;

    forkJoin({
      prix: this.prixService.getPrix(),
      stations: this.stationsService.getStations(),
      carburants: this.carburantsService.getCarburants()
    }).subscribe({
      next: (data) => {
        // Enrichir les prix avec les noms des stations et carburants
        this.prixList = data.prix.map((p: any) => {
          const station = data.stations.find((s: Station) => s.id === p.station?.id);
          const carburant = data.carburants.find((c: Carburant) => c.id === p.carburant?.id);
          return {
            ...p,
            stationNom: station?.nom || 'Inconnue',
            stationVille: station?.ville || '',
            carburantType: carburant?.type || 'Inconnu'
          };
        });
        this.loading = false;
        console.log('✅ Prix chargés:', this.prixList);
      },
      error: (error) => {
        console.error('❌ Erreur:', error);
        this.loading = false;
      }
    });
  }

  editPrix(prix: any): void {
    this.selectedPrix = {
      id: prix.id,
      prix: prix.prix,
      date: prix.date,
      station: { id: prix.station.id },
      carburant: { id: prix.carburant.id }
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deletePrix(id: number | undefined): void {
    if (!id) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer ce prix ?')) {
      this.prixService.deletePrix(id).subscribe({
        next: () => {
          console.log('✅ Prix supprimé');
          this.loadPrix();
        },
        error: (error) => console.error('❌ Erreur:', error)
      });
    }
  }
}

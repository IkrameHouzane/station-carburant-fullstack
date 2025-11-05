import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StationsService, Station } from '../../services/stations';
import { StationFormComponent } from '../station-form/station-form';

@Component({
  selector: 'app-stations-list',
  imports: [CommonModule, StationFormComponent],
  templateUrl: './stations-list.html',
  styleUrls: ['./stations-list.css']
})
export class StationsListComponent implements OnInit {
  stations: Station[] = [];
  loading: boolean = false;
  selectedStation: Station | null = null;

  constructor(private stationsService: StationsService) {}

  ngOnInit(): void {
    this.loadStations();
  }

  loadStations(): void {
    this.loading = true;
    this.selectedStation = null; // Réinitialiser la sélection
    this.stationsService.getStations().subscribe({
      next: (data) => {
        this.stations = data;
        this.loading = false;
        console.log('✅ Stations chargées:', data);
      },
      error: (error) => {
        console.error('❌ Erreur chargement:', error);
        this.loading = false;
      }
    });
  }

  editStation(station: Station): void {
    this.selectedStation = station;
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll vers le formulaire
  }

  deleteStation(id: number | undefined): void {
    if (!id) return;

    if (confirm('Êtes-vous sûr de vouloir supprimer cette station ?')) {
      this.stationsService.deleteStation(id).subscribe({
        next: () => {
          console.log('✅ Station supprimée');
          this.loadStations();
        },
        error: (error) => {
          console.error('❌ Erreur suppression:', error);
        }
      });
    }
  }
}

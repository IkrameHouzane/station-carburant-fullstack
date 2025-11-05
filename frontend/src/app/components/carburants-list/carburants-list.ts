import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarburantsService, Carburant } from '../../services/carburants';
import { CarburantFormComponent } from '../carburant-form/carburant-form';

@Component({
  selector: 'app-carburants-list',
  imports: [CommonModule, CarburantFormComponent],
  templateUrl: './carburants-list.html',
  styleUrls: ['./carburants-list.css']
})
export class CarburantsListComponent implements OnInit {
  carburants: Carburant[] = [];
  loading: boolean = false;
  selectedCarburant: Carburant | null = null;

  constructor(private carburantsService: CarburantsService) {}

  ngOnInit(): void {
    this.loadCarburants();
  }

  loadCarburants(): void {
    this.loading = true;
    this.selectedCarburant = null;
    this.carburantsService.getCarburants().subscribe({
      next: (data) => {
        this.carburants = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur:', error);
        this.loading = false;
      }
    });
  }

  editCarburant(carburant: Carburant): void {
    this.selectedCarburant = carburant;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteCarburant(id: number | undefined): void {
    if (!id) return;
    if (confirm('Êtes-vous sûr ?')) {
      this.carburantsService.deleteCarburant(id).subscribe({
        next: () => this.loadCarburants(),
        error: (error) => console.error('❌ Erreur:', error)
      });
    }
  }
}

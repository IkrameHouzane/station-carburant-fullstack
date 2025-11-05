import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrixService, PrixJournalier } from '../../services/prix';
import { StationsService, Station } from '../../services/stations';
import { CarburantsService, Carburant } from '../../services/carburants';

@Component({
  selector: 'app-prix-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './prix-form.html',
  styleUrls: ['./prix-form.css']
})
export class PrixFormComponent implements OnInit, OnChanges {
  @Input() prixToEdit: PrixJournalier | null = null;
  @Output() prixCreated = new EventEmitter<void>();
  @Output() prixUpdated = new EventEmitter<void>();

  prix: PrixJournalier = {
    prix: 0,
    date: '',
    station: { id: 0 },
    carburant: { id: 0 }
  };

  stations: Station[] = [];
  carburants: Carburant[] = [];
  isEditMode: boolean = false;

  constructor(
    private prixService: PrixService,
    private stationsService: StationsService,
    private carburantsService: CarburantsService
  ) {}

  ngOnInit(): void {
    this.loadStations();
    this.loadCarburants();
    this.setDefaultDate();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['prixToEdit'] && this.prixToEdit) {
      this.prix = { ...this.prixToEdit };
      this.isEditMode = true;
    }
  }

  loadStations(): void {
    this.stationsService.getStations().subscribe({
      next: (data) => {
        this.stations = data;
        if (data.length > 0 && !this.isEditMode) {
          this.prix.station.id = data[0].id || 0;
        }
      },
      error: (error) => console.error('❌ Erreur stations:', error)
    });
  }

  loadCarburants(): void {
    this.carburantsService.getCarburants().subscribe({
      next: (data) => {
        this.carburants = data;
        if (data.length > 0 && !this.isEditMode) {
          this.prix.carburant.id = data[0].id || 0;
        }
      },
      error: (error) => console.error('❌ Erreur carburants:', error)
    });
  }

  setDefaultDate(): void {
    if (!this.isEditMode) {
      const today = new Date();
      this.prix.date = today.toISOString().split('T')[0];
    }
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      if (this.isEditMode && this.prix.id) {
        this.prixService.updatePrix(this.prix.id, this.prix).subscribe({
          next: (response) => {
            console.log('✅ Prix modifié:', response);
            this.resetForm();
            this.prixUpdated.emit();
          },
          error: (error) => {
            console.error('❌ Erreur:', error);
            alert('Erreur lors de la modification');
          }
        });
      } else {
        this.prixService.createPrix(this.prix).subscribe({
          next: (response) => {
            console.log('✅ Prix créé:', response);
            this.resetForm();
            this.prixCreated.emit();
          },
          error: (error) => {
            console.error('❌ Erreur:', error);
            alert('Erreur lors de la création');
          }
        });
      }
    }
  }

  isFormValid(): boolean {
    return this.prix.prix > 0 &&
      this.prix.date !== '' &&
      this.prix.station.id > 0 &&
      this.prix.carburant.id > 0;
  }

  resetForm(): void {
    this.prix = {
      prix: 0,
      date: '',
      station: { id: this.stations.length > 0 ? this.stations[0].id || 0 : 0 },
      carburant: { id: this.carburants.length > 0 ? this.carburants[0].id || 0 : 0 }
    };
    this.isEditMode = false;
    this.setDefaultDate();
  }

  cancelEdit(): void {
    this.resetForm();
    this.prixUpdated.emit();
  }
}

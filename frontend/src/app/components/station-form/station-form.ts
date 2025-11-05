import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StationsService, Station } from '../../services/stations';

@Component({
  selector: 'app-station-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './station-form.html',
  styleUrls: ['./station-form.css']
})
export class StationFormComponent implements OnChanges {
  @Input() stationToEdit: Station | null = null;
  @Output() stationCreated = new EventEmitter<void>();
  @Output() stationUpdated = new EventEmitter<void>();

  station: Station = {
    nom: '',
    adresse: '',
    ville: '',
    telephone: ''
  };

  isEditMode: boolean = false;

  constructor(private stationsService: StationsService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['stationToEdit'] && this.stationToEdit) {
      this.station = { ...this.stationToEdit };
      this.isEditMode = true;
    }
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      if (this.isEditMode && this.station.id) {
        // MODE MODIFICATION
        this.stationsService.updateStation(this.station.id, this.station).subscribe({
          next: (response) => {
            console.log('✅ Station modifiée:', response);
            this.resetForm();
            this.stationUpdated.emit();
          },
          error: (error) => {
            console.error('❌ Erreur modification:', error);
            alert('Erreur lors de la modification');
          }
        });
      } else {
        // MODE CRÉATION
        this.stationsService.createStation(this.station).subscribe({
          next: (response) => {
            console.log('✅ Station créée:', response);
            this.resetForm();
            this.stationCreated.emit();
          },
          error: (error) => {
            console.error('❌ Erreur création:', error);
            alert('Erreur lors de la création');
          }
        });
      }
    }
  }

  isFormValid(): boolean {
    return this.station.nom.trim() !== '' &&
      this.station.adresse.trim() !== '' &&
      this.station.ville.trim() !== '' &&
      this.station.telephone.trim() !== '';
  }

  resetForm(): void {
    this.station = {
      nom: '',
      adresse: '',
      ville: '',
      telephone: ''
    };
    this.isEditMode = false;
  }

  cancelEdit(): void {
    this.resetForm();
    this.stationUpdated.emit();
  }
}

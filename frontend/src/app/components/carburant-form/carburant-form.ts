import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarburantsService, Carburant } from '../../services/carburants';

@Component({
  selector: 'app-carburant-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './carburant-form.html',
  styleUrls: ['./carburant-form.css']
})
export class CarburantFormComponent implements OnChanges {
  @Input() carburantToEdit: Carburant | null = null;
  @Output() carburantCreated = new EventEmitter<void>();
  @Output() carburantUpdated = new EventEmitter<void>();

  carburant: Carburant = {
    type: '',
    description: ''
  };

  isEditMode: boolean = false;

  constructor(private carburantsService: CarburantsService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['carburantToEdit'] && this.carburantToEdit) {
      this.carburant = { ...this.carburantToEdit };
      this.isEditMode = true;
    }
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      if (this.isEditMode && this.carburant.id) {
        this.carburantsService.updateCarburant(this.carburant.id, this.carburant).subscribe({
          next: (response) => {
            console.log('✅ Carburant modifié:', response);
            this.resetForm();
            this.carburantUpdated.emit();
          },
          error: (error) => {
            console.error('❌ Erreur:', error);
            alert('Erreur lors de la modification');
          }
        });
      } else {
        this.carburantsService.createCarburant(this.carburant).subscribe({
          next: (response) => {
            console.log('✅ Carburant créé:', response);
            this.resetForm();
            this.carburantCreated.emit();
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
    return this.carburant.type.trim() !== '' &&
      this.carburant.description.trim() !== '';
  }

  resetForm(): void {
    this.carburant = {
      type: '',
      description: ''
    };
    this.isEditMode = false;
  }

  cancelEdit(): void {
    this.resetForm();
    this.carburantUpdated.emit();
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StationsListComponent } from './components/stations-list/stations-list';
import { CarburantsListComponent } from './components/carburants-list/carburants-list';
import { PrixListComponent } from './components/prix-list/prix-list';

@Component({
  selector: 'app-root',
  imports: [CommonModule, StationsListComponent, CarburantsListComponent, PrixListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activeTab: string = 'stations';
}

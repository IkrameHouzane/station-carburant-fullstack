import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarburantsList } from './carburants-list';

describe('CarburantsList', () => {
  let component: CarburantsList;
  let fixture: ComponentFixture<CarburantsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarburantsList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarburantsList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

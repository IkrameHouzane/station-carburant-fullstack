import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrixForm } from './prix-form';

describe('PrixForm', () => {
  let component: PrixForm;
  let fixture: ComponentFixture<PrixForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrixForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrixForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

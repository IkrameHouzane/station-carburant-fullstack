import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrixList } from './prix-list';

describe('PrixList', () => {
  let component: PrixList;
  let fixture: ComponentFixture<PrixList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrixList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrixList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

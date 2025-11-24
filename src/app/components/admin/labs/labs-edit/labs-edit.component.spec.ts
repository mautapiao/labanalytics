import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabsEditComponent } from './labs-edit.component';

describe('LabsEditComponent', () => {
  let component: LabsEditComponent;
  let fixture: ComponentFixture<LabsEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabsEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LabsEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

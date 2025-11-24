import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabsCreateComponent } from './labs-create.component';

describe('LabsCreateComponent', () => {
  let component: LabsCreateComponent;
  let fixture: ComponentFixture<LabsCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabsCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LabsCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
